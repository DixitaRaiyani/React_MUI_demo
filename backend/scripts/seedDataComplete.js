const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
require('dotenv').config();

/**
 * Complete Database Seeding Script
 * This script will:
 * 1. Try to seed from CSV file first
 * 2. If CSV fails, fall back to hardcoded sample data
 * 3. Handle all database operations independently
 * 4. Provide comprehensive error handling and logging
 */

class DatabaseSeeder {
    constructor() {
        this.connection = null;
        this.successCount = 0;
        this.errorCount = 0;
        this.csvPath = path.join(__dirname, '../../BMW_Aptitude_Test_Test_Data_ElectricCarData.csv');

        // Sample fallback data
        this.sampleCars = [
            {
                brand: 'Tesla',
                model: 'Model 3 Long Range',
                accelsec: 4.6,
                topspeed_kmh: 233,
                range_km: 450,
                efficiency_whkm: 161,
                fastcharge_kmh: 940,
                rapidcharge: 'Yes',
                powertrain: 'AWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'Sedan',
                segment: 'D',
                seats: 5,
                priceeuro: 55480,
                date: '2024-01-01'
            },
            {
                brand: 'BMW',
                model: 'iX3',
                accelsec: 6.8,
                topspeed_kmh: 180,
                range_km: 360,
                efficiency_whkm: 206,
                fastcharge_kmh: 560,
                rapidcharge: 'Yes',
                powertrain: 'RWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'SUV',
                segment: 'D',
                seats: 5,
                priceeuro: 68040,
                date: '2024-01-02'
            },
            {
                brand: 'Volkswagen',
                model: 'ID.3 Pro',
                accelsec: 7.9,
                topspeed_kmh: 160,
                range_km: 440,
                efficiency_whkm: 175,
                fastcharge_kmh: 590,
                rapidcharge: 'Yes',
                powertrain: 'RWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'Hatchback',
                segment: 'C',
                seats: 4,
                priceeuro: 40936,
                date: '2024-01-03'
            },
            {
                brand: 'Audi',
                model: 'Q4 e-tron',
                accelsec: 6.3,
                topspeed_kmh: 180,
                range_km: 400,
                efficiency_whkm: 193,
                fastcharge_kmh: 540,
                rapidcharge: 'Yes',
                powertrain: 'AWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'SUV',
                segment: 'D',
                seats: 5,
                priceeuro: 55000,
                date: '2024-01-04'
            },
            {
                brand: 'Porsche',
                model: 'Taycan Turbo S',
                accelsec: 2.8,
                topspeed_kmh: 260,
                range_km: 375,
                efficiency_whkm: 223,
                fastcharge_kmh: 780,
                rapidcharge: 'Yes',
                powertrain: 'AWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'Sedan',
                segment: 'F',
                seats: 4,
                priceeuro: 180781,
                date: '2024-01-05'
            },
            {
                brand: 'Mercedes',
                model: 'EQC 400 4MATIC',
                accelsec: 5.1,
                topspeed_kmh: 180,
                range_km: 370,
                efficiency_whkm: 216,
                fastcharge_kmh: 440,
                rapidcharge: 'Yes',
                powertrain: 'AWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'SUV',
                segment: 'D',
                seats: 5,
                priceeuro: 69484,
                date: '2024-01-06'
            },
            {
                brand: 'Nissan',
                model: 'Leaf',
                accelsec: 7.9,
                topspeed_kmh: 144,
                range_km: 220,
                efficiency_whkm: 164,
                fastcharge_kmh: 230,
                rapidcharge: 'Yes',
                powertrain: 'FWD',
                plugtype: 'Type 2 CHAdeMO',
                bodystyle: 'Hatchback',
                segment: 'C',
                seats: 5,
                priceeuro: 29234,
                date: '2024-01-07'
            },
            {
                brand: 'Hyundai',
                model: 'Kona Electric 64 kWh',
                accelsec: 7.9,
                topspeed_kmh: 167,
                range_km: 400,
                efficiency_whkm: 160,
                fastcharge_kmh: 380,
                rapidcharge: 'Yes',
                powertrain: 'FWD',
                plugtype: 'Type 2 CCS',
                bodystyle: 'SUV',
                segment: 'B',
                seats: 5,
                priceeuro: 40795,
                date: '2024-01-08'
            }
        ];
    }

    async connect() {
        try {
            console.log('🔌 Connecting to database...');

            this.connection = await mysql.createConnection({
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT) || 3306,
                user: process.env.DB_USER || 'root',
                password: process.env.DB_PASSWORD || '',
                database: process.env.DB_NAME || 'bmw_electric_cars',
                ssl: process.env.DB_HOST && process.env.DB_HOST.includes('aivencloud.com') ? {
                    rejectUnauthorized: false
                } : false,
                acquireTimeout: 60000,
                timeout: 60000
            });

            console.log('✅ Database connection established');
            return true;
        } catch (error) {
            console.error('❌ Database connection failed:', error.message);
            return false;
        }
    }

    async createTableIfNotExists() {
        try {
            console.log('🏗️  Ensuring table exists...');

            const createTableQuery = `
                CREATE TABLE IF NOT EXISTS electric_cars (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    brand VARCHAR(255),
                    model VARCHAR(255),
                    accelsec DECIMAL(4,2),
                    topspeed_kmh INT,
                    range_km INT,
                    efficiency_whkm INT,
                    fastcharge_kmh INT,
                    rapidcharge ENUM('Yes', 'No') DEFAULT 'No',
                    powertrain VARCHAR(10),
                    plugtype VARCHAR(50),
                    bodystyle VARCHAR(50),
                    segment VARCHAR(10),
                    seats INT,
                    priceeuro DECIMAL(10,2),
                    date DATE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_brand (brand),
                    INDEX idx_model (model),
                    INDEX idx_range (range_km),
                    INDEX idx_price (priceeuro)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            `;

            await this.connection.execute(createTableQuery);
            console.log('✅ Table ready');
        } catch (error) {
            console.error('❌ Table creation failed:', error.message);
            throw error;
        }
    }

    async clearExistingData() {
        try {
            console.log('🗑️  Clearing existing data...');

            await this.connection.execute('DELETE FROM electric_cars');
            await this.connection.execute('ALTER TABLE electric_cars AUTO_INCREMENT = 1');

            console.log('✅ Existing data cleared');
        } catch (error) {
            console.error('❌ Failed to clear existing data:', error.message);
            throw error;
        }
    }

    parseDate(dateString) {
        if (!dateString) return null;

        try {
            // Handle different date formats
            const date = new Date(dateString);
            if (isNaN(date.getTime())) {
                // Try parsing MM/DD/YY format
                const parts = dateString.split('/');
                if (parts.length === 3) {
                    const month = parseInt(parts[0]);
                    const day = parseInt(parts[1]);
                    let year = parseInt(parts[2]);

                    // Convert 2-digit year to 4-digit
                    if (year < 100) {
                        year += year < 50 ? 2000 : 1900;
                    }

                    return new Date(year, month - 1, day).toISOString().split('T')[0];
                }
                return null;
            }

            return date.toISOString().split('T')[0];
        } catch {
            return null;
        }
    }

    cleanAndValidateData(row) {
        return {
            brand: row.Brand?.trim() || null,
            model: row.Model?.trim() || null,
            accelsec: parseFloat(row.AccelSec) || null,
            topspeed_kmh: parseInt(row.TopSpeed_KmH) || null,
            range_km: parseInt(row.Range_Km) || null,
            efficiency_whkm: parseInt(row.Efficiency_WhKm) || null,
            fastcharge_kmh: parseInt(row.FastCharge_KmH) || null,
            rapidcharge: row.RapidCharge?.trim() === 'Yes' ? 'Yes' : 'No',
            powertrain: row.PowerTrain?.trim() || null,
            plugtype: row.PlugType?.trim() || null,
            bodystyle: row.BodyStyle?.trim() || null,
            segment: row.Segment?.trim() || null,
            seats: parseInt(row.Seats) || null,
            priceeuro: parseFloat(row.PriceEuro) || null,
            date: this.parseDate(row.Date) || null
        };
    }

    async loadCsvData() {
        return new Promise((resolve, reject) => {
            const cars = [];

            if (!fs.existsSync(this.csvPath)) {
                console.log(`⚠️  CSV file not found at: ${this.csvPath}`);
                resolve(null);
                return;
            }

            console.log(`📄 Reading CSV file: ${this.csvPath}`);

            fs.createReadStream(this.csvPath)
                .pipe(csv())
                .on('data', (row) => {
                    const car = this.cleanAndValidateData(row);
                    cars.push(car);
                })
                .on('end', () => {
                    console.log(`📊 Parsed ${cars.length} records from CSV`);
                    resolve(cars);
                })
                .on('error', (error) => {
                    console.error('❌ CSV parsing error:', error.message);
                    resolve(null);
                });
        });
    }

    async insertCar(car) {
        const insertQuery = `
            INSERT INTO electric_cars (
                brand, model, accelsec, topspeed_kmh, range_km, efficiency_whkm,
                fastcharge_kmh, rapidcharge, powertrain, plugtype, bodystyle,
                segment, seats, priceeuro, date
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        try {
            await this.connection.execute(insertQuery, [
                car.brand, car.model, car.accelsec, car.topspeed_kmh,
                car.range_km, car.efficiency_whkm, car.fastcharge_kmh,
                car.rapidcharge, car.powertrain, car.plugtype,
                car.bodystyle, car.segment, car.seats, car.priceeuro, car.date
            ]);
            this.successCount++;
            return true;
        } catch (error) {
            console.error(`❌ Error inserting ${car.brand} ${car.model}:`, error.message);
            this.errorCount++;
            return false;
        }
    }

    async insertData(cars) {
        console.log(`💾 Inserting ${cars.length} records...`);

        for (const car of cars) {
            await this.insertCar(car);
        }

        console.log(`✅ Successfully inserted ${this.successCount} records`);
        if (this.errorCount > 0) {
            console.log(`⚠️  Failed to insert ${this.errorCount} records`);
        }
    }

    async verifyData() {
        try {
            const [countResult] = await this.connection.execute('SELECT COUNT(*) as total FROM electric_cars');
            const totalRecords = countResult[0].total;

            console.log(`📈 Total records in database: ${totalRecords}`);

            if (totalRecords > 0) {
                const [sampleData] = await this.connection.execute(
                    'SELECT brand, model, range_km, priceeuro FROM electric_cars ORDER BY brand LIMIT 5'
                );

                console.log('\n📋 Sample data:');
                sampleData.forEach((car, index) => {
                    console.log(`   ${index + 1}. ${car.brand} ${car.model} - Range: ${car.range_km}km, Price: €${car.priceeuro?.toLocaleString() || 'N/A'}`);
                });

                // Show statistics
                const [stats] = await this.connection.execute(`
                    SELECT 
                        COUNT(DISTINCT brand) as unique_brands,
                        MIN(range_km) as min_range,
                        MAX(range_km) as max_range,
                        AVG(range_km) as avg_range,
                        MIN(priceeuro) as min_price,
                        MAX(priceeuro) as max_price,
                        AVG(priceeuro) as avg_price
                    FROM electric_cars 
                    WHERE range_km IS NOT NULL AND priceeuro IS NOT NULL
                `);

                if (stats[0]) {
                    console.log('\n📊 Database Statistics:');
                    console.log(`   Unique Brands: ${stats[0].unique_brands}`);
                    console.log(`   Range: ${stats[0].min_range}km - ${stats[0].max_range}km (avg: ${Math.round(stats[0].avg_range)}km)`);
                    console.log(`   Price: €${Math.round(stats[0].min_price).toLocaleString()} - €${Math.round(stats[0].max_price).toLocaleString()} (avg: €${Math.round(stats[0].avg_price).toLocaleString()})`);
                }
            }

            return totalRecords;
        } catch (error) {
            console.error('❌ Error verifying data:', error.message);
            return 0;
        }
    }

    async seed() {
        try {
            console.log('🌱 Starting comprehensive database seeding...');
            console.log('='.repeat(50));

            // Step 1: Connect to database
            const connected = await this.connect();
            if (!connected) {
                throw new Error('Failed to connect to database');
            }

            // Step 2: Ensure table exists
            await this.createTableIfNotExists();

            // Step 3: Clear existing data
            await this.clearExistingData();

            // Step 4: Try to load CSV data first
            let cars = await this.loadCsvData();

            // Step 5: Fall back to sample data if CSV failed
            if (!cars || cars.length === 0) {
                console.log('🔄 Falling back to sample data...');
                cars = this.sampleCars;
                console.log(`📦 Using ${cars.length} sample records`);
            }

            // Step 6: Insert data
            await this.insertData(cars);

            // Step 7: Verify insertion
            const totalRecords = await this.verifyData();

            console.log('\n' + '='.repeat(50));
            console.log('🎉 Database seeding completed successfully!');
            console.log('🚀 You can now start the server and frontend');

            if (totalRecords === 0) {
                console.log('⚠️  Warning: No data was inserted');
                return false;
            }

            return true;

        } catch (error) {
            console.error('❌ Database seeding failed:', error.message);
            console.error('Stack trace:', error.stack);
            return false;
        } finally {
            if (this.connection) {
                await this.connection.end();
                console.log('📡 Database connection closed');
            }
        }
    }
}

// Main execution
async function main() {
    const seeder = new DatabaseSeeder();
    const success = await seeder.seed();

    if (!success) {
        process.exit(1);
    }
}

// Run seeding if this file is executed directly
if (require.main === module) {
    main().catch(error => {
        console.error('❌ Unhandled error:', error);
        process.exit(1);
    });
}

module.exports = DatabaseSeeder;
