const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
    let connection;

    try {
        console.log('🔄 Initializing BMW Electric Cars Database...');

        // Connect to MySQL without specifying database
        const isCloudDB = process.env.DB_HOST && process.env.DB_HOST.includes('aivencloud.com');

        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            ...(isCloudDB && { database: process.env.DB_NAME }),
            ssl: isCloudDB ? {
                rejectUnauthorized: false
            } : false
        });

        console.log('✅ Connected to MySQL server');

        // For cloud databases like Aiven, we use the existing database
        const dbName = process.env.DB_NAME || 'bmw_electric_cars';

        // For cloud providers, we don't create databases - they're pre-created
        if (process.env.DB_HOST && process.env.DB_HOST.includes('aivencloud.com')) {
            console.log(`✅ Using cloud database '${dbName}'`);
        } else {
            // For local development, create database if it doesn't exist
            await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
            console.log(`✅ Database '${dbName}' created or already exists`);
            await connection.execute(`USE \`${dbName}\``);
            console.log(`✅ Using database '${dbName}'`);
        }

        // Create electric_cars table
        const createTableQuery = `
      CREATE TABLE IF NOT EXISTS electric_cars (
        id INT AUTO_INCREMENT PRIMARY KEY,
        brand VARCHAR(100) NOT NULL,
        model VARCHAR(150) NOT NULL,
        accelsec DECIMAL(4,2) NULL COMMENT 'Acceleration 0-100 km/h in seconds',
        topspeed_kmh INT NULL COMMENT 'Top speed in km/h',
        range_km INT NULL COMMENT 'Range in kilometers',
        efficiency_whkm INT NULL COMMENT 'Efficiency in Wh/km',
        fastcharge_kmh INT NULL COMMENT 'Fast charging speed km/h',
        rapidcharge ENUM('Yes', 'No') DEFAULT 'No' COMMENT 'Rapid charge capability',
        powertrain ENUM('FWD', 'RWD', 'AWD') NULL COMMENT 'Power train type',
        plugtype VARCHAR(50) NULL COMMENT 'Plug type for charging',
        bodystyle VARCHAR(50) NULL COMMENT 'Body style of the vehicle',
        segment CHAR(1) NULL COMMENT 'Vehicle segment (A, B, C, D, F)',
        seats TINYINT NULL COMMENT 'Number of seats',
        priceeuro DECIMAL(10,2) NULL COMMENT 'Price in Euros',
        date DATE NULL COMMENT 'Date of data entry',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        
        INDEX idx_brand (brand),
        INDEX idx_model (model),
        INDEX idx_powertrain (powertrain),
        INDEX idx_bodystyle (bodystyle),
        INDEX idx_segment (segment),
        INDEX idx_price (priceeuro),
        INDEX idx_range (range_km),
        INDEX idx_brand_model (brand, model)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      COMMENT='Electric cars data for BMW DataGrid application'
    `;

        await connection.execute(createTableQuery);
        console.log('✅ Table "electric_cars" created successfully');

        // Check if table has data
        const [rows] = await connection.execute('SELECT COUNT(*) as count FROM electric_cars');
        const recordCount = rows[0].count;

        console.log(`📊 Current records in database: ${recordCount}`);

        if (recordCount === 0) {
            console.log('💡 No data found. Run "npm run seed-data" to populate the database with CSV data.');
        }

        console.log('🎉 Database initialization completed successfully!');
        console.log('');
        console.log('📝 Next steps:');
        console.log('   1. Copy .env.example to .env and update your database credentials');
        console.log('   2. Run "npm run seed-data" to import CSV data');
        console.log('   3. Run "npm run dev" to start the development server');

    } catch (error) {
        console.error('❌ Database initialization failed:', error.message);

        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('');
            console.log('🔧 Troubleshooting:');
            console.log('   - Check your MySQL username and password in .env file');
            console.log('   - Make sure MySQL server is running');
            console.log('   - Verify user has CREATE DATABASE privileges');
        }

        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('📡 Database connection closed');
        }
    }
}

// Run initialization if this file is executed directly
if (require.main === module) {
    initializeDatabase();
}

module.exports = initializeDatabase;
