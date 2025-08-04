const db = require('../config/database');

class CarService {

    /**
     * Get all cars with pagination, search, and filtering
     */
    async getAllCars(options = {}) {
        try {
            const {
                page = 1,
                limit = 50,
                search = '',
                sortBy = 'id',
                sortOrder = 'ASC',
                filters = {}
            } = options;

            const offset = (page - 1) * limit;
            let whereClause = '';
            let params = [];

            // Build search clause
            if (search && search.trim()) {
                const searchFields = [
                    'brand', 'model', 'powertrain', 'plugtype',
                    'bodystyle', 'segment'
                ];

                const searchConditions = searchFields.map(field =>
                    `${field} LIKE ?`
                ).join(' OR ');

                whereClause += `(${searchConditions})`;

                // Add search parameter for each field
                searchFields.forEach(() => {
                    params.push(`%${search.trim()}%`);
                });
            }

            // Build filter clauses
            if (filters && Object.keys(filters).length > 0) {
                const filterConditions = [];

                Object.entries(filters).forEach(([column, filterConfig]) => {
                    const { type, value } = filterConfig;

                    if (value === null || value === undefined || value === '') return;

                    let condition = '';

                    switch (type) {
                        case 'equals':
                            condition = `${column} = ?`;
                            params.push(value);
                            break;
                        case 'contains':
                            condition = `${column} LIKE ?`;
                            params.push(`%${value}%`);
                            break;
                        case 'startsWith':
                            condition = `${column} LIKE ?`;
                            params.push(`${value}%`);
                            break;
                        case 'endsWith':
                            condition = `${column} LIKE ?`;
                            params.push(`%${value}`);
                            break;
                        case 'isEmpty':
                            condition = `(${column} IS NULL OR ${column} = '')`;
                            break;
                        case 'isNotEmpty':
                            condition = `(${column} IS NOT NULL AND ${column} != '')`;
                            break;
                        case 'greaterThan':
                            condition = `${column} > ?`;
                            params.push(value);
                            break;
                        case 'lessThan':
                            condition = `${column} < ?`;
                            params.push(value);
                            break;
                        case 'greaterThanOrEqual':
                            condition = `${column} >= ?`;
                            params.push(value);
                            break;
                        case 'lessThanOrEqual':
                            condition = `${column} <= ?`;
                            params.push(value);
                            break;
                    }

                    if (condition) {
                        filterConditions.push(condition);
                    }
                });

                if (filterConditions.length > 0) {
                    if (whereClause) {
                        whereClause += ' AND ';
                    }
                    whereClause += filterConditions.join(' AND ');
                }
            }

            // Add WHERE clause if conditions exist
            const finalWhereClause = whereClause ? `WHERE ${whereClause}` : '';

            // Validate sort parameters
            const allowedSortColumns = [
                'id', 'brand', 'model', 'accelsec', 'topspeed_kmh',
                'range_km', 'efficiency_whkm', 'fastcharge_kmh',
                'rapidcharge', 'powertrain', 'plugtype', 'bodystyle',
                'segment', 'seats', 'priceeuro', 'date'
            ];

            const validSortBy = allowedSortColumns.includes(sortBy.toLowerCase()) ? sortBy : 'id';
            const validSortOrder = ['ASC', 'DESC'].includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'ASC';

            // Get total count
            const countQuery = `SELECT COUNT(*) as total FROM electric_cars ${finalWhereClause}`;
            console.log('Count Query:', countQuery);
            console.log('Count Params:', params);
            const countResult = await db.query(countQuery, params);
            const total = countResult[0].total;

            // Get paginated data
            const limitValue = parseInt(limit);
            const offsetValue = parseInt(offset);
            const dataQuery = `SELECT * FROM electric_cars ${finalWhereClause} ORDER BY ${validSortBy} ${validSortOrder} LIMIT ${limitValue} OFFSET ${offsetValue}`;
            console.log('Data Query:', dataQuery);
            console.log('Data Params:', params);
            const cars = await db.query(dataQuery, params);

            return {
                data: cars,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    totalPages: Math.ceil(total / limit),
                    hasNext: page * limit < total,
                    hasPrev: page > 1
                }
            };
        } catch (error) {
            console.error('Error in getAllCars:', error);
            throw error;
        }
    }

    /**
     * Get a single car by ID
     */
    async getCarById(id) {
        const query = 'SELECT * FROM electric_cars WHERE id = ?';
        const result = await db.query(query, [id]);

        if (result.length === 0) {
            throw new Error('Car not found');
        }

        return result[0];
    }

    /**
     * Create a new car record
     */
    async createCar(carData) {
        const {
            brand, model, accelsec, topspeed_kmh, range_km, efficiency_whkm,
            fastcharge_kmh, rapidcharge, powertrain, plugtype, bodystyle,
            segment, seats, priceeuro, date
        } = carData;

        const query = `
      INSERT INTO electric_cars (
        brand, model, accelsec, topspeed_kmh, range_km, efficiency_whkm,
        fastcharge_kmh, rapidcharge, powertrain, plugtype, bodystyle,
        segment, seats, priceeuro, date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        const params = [
            brand, model, accelsec, topspeed_kmh, range_km, efficiency_whkm,
            fastcharge_kmh, rapidcharge, powertrain, plugtype, bodystyle,
            segment, seats, priceeuro, date
        ];

        const result = await db.query(query, params);

        // Return the created car
        return await this.getCarById(result.insertId);
    }

    /**
     * Update a car record
     */
    async updateCar(id, carData) {
        // First check if car exists
        await this.getCarById(id);

        const allowedFields = [
            'brand', 'model', 'accelsec', 'topspeed_kmh', 'range_km',
            'efficiency_whkm', 'fastcharge_kmh', 'rapidcharge', 'powertrain',
            'plugtype', 'bodystyle', 'segment', 'seats', 'priceeuro', 'date'
        ];

        const updateFields = [];
        const params = [];

        Object.entries(carData).forEach(([key, value]) => {
            if (allowedFields.includes(key) && value !== undefined) {
                updateFields.push(`${key} = ?`);
                params.push(value);
            }
        });

        if (updateFields.length === 0) {
            throw new Error('No valid fields to update');
        }

        params.push(id);

        const query = `
      UPDATE electric_cars 
      SET ${updateFields.join(', ')} 
      WHERE id = ?
    `;

        await db.query(query, params);

        // Return the updated car
        return await this.getCarById(id);
    }

    /**
     * Delete a car record
     */
    async deleteCar(id) {
        // First check if car exists
        const car = await this.getCarById(id);

        const query = 'DELETE FROM electric_cars WHERE id = ?';
        await db.query(query, [id]);

        return { message: 'Car deleted successfully', deletedCar: car };
    }

    /**
     * Get unique values for a specific column (for filter options)
     */
    async getUniqueValues(column) {
        const allowedColumns = [
            'brand', 'powertrain', 'plugtype', 'bodystyle',
            'segment', 'rapidcharge'
        ];

        if (!allowedColumns.includes(column)) {
            throw new Error('Invalid column specified');
        }

        const query = `
      SELECT DISTINCT ${column} as value 
      FROM electric_cars 
      WHERE ${column} IS NOT NULL AND ${column} != ''
      ORDER BY ${column}
    `;

        const result = await db.query(query);
        return result.map(row => row.value);
    }

    /**
     * Get statistics about the car data
     */
    async getStatistics() {
        const queries = {
            total: 'SELECT COUNT(*) as count FROM electric_cars',
            byBrand: 'SELECT brand, COUNT(*) as count FROM electric_cars GROUP BY brand ORDER BY count DESC',
            byPowertrain: 'SELECT powertrain, COUNT(*) as count FROM electric_cars GROUP BY powertrain',
            avgRange: 'SELECT AVG(range_km) as avg_range FROM electric_cars WHERE range_km IS NOT NULL',
            avgPrice: 'SELECT AVG(priceeuro) as avg_price FROM electric_cars WHERE priceeuro IS NOT NULL',
            priceRange: 'SELECT MIN(priceeuro) as min_price, MAX(priceeuro) as max_price FROM electric_cars WHERE priceeuro IS NOT NULL'
        };

        const results = {};

        for (const [key, query] of Object.entries(queries)) {
            results[key] = await db.query(query);
        }

        return {
            totalCars: results.total[0].count,
            carsByBrand: results.byBrand,
            carsByPowertrain: results.byPowertrain,
            averageRange: Math.round(results.avgRange[0].avg_range || 0),
            averagePrice: Math.round(results.avgPrice[0].avg_price || 0),
            priceRange: {
                min: results.priceRange[0].min_price,
                max: results.priceRange[0].max_price
            }
        };
    }
}

module.exports = new CarService();
