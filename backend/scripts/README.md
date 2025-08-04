# Database Seeding Documentation

This directory contains several scripts for seeding the electric cars database with test data.

## Available Seeding Scripts

### 1. Complete Seeding Script (Recommended)

**File:** `seedDataComplete.js`  
**Command:** `npm run seed-complete`

This is the most comprehensive and robust seeding script that:

- ✅ **Automatically creates the table** if it doesn't exist
- ✅ **Tries CSV data first**, falls back to sample data if CSV fails
- ✅ **Comprehensive error handling** and validation
- ✅ **Data cleaning and transformation**
- ✅ **Connection management** with proper cleanup
- ✅ **Detailed logging** and progress reporting
- ✅ **Database statistics** after seeding
- ✅ **Works independently** without external dependencies

**Features:**

- Handles both CSV file and hardcoded sample data
- Creates database table structure automatically
- Validates and cleans all data before insertion
- Provides detailed progress and error reporting
- Shows database statistics after completion
- Proper date parsing for different formats
- Handles connection timeouts and SSL configurations

### 2. Quick Sample Data Seeding

**File:** `quickSeed.js`  
**Command:** `npm run quick-seed`

Fast seeding with 5 sample electric cars for quick testing:

- Tesla Model 3 Long Range
- BMW iX3
- Volkswagen ID.3 Pro
- Audi Q4 e-tron
- Porsche Taycan Turbo S

### 3. CSV-Only Seeding

**File:** `seedData.js` / `seedDataFixed.js`  
**Command:** `npm run seed-data`

Legacy scripts that only work with CSV file data.

## Usage Instructions

### Prerequisites

1. Ensure your `.env` file has the correct database credentials:

   ```env
   DB_HOST=your_host
   DB_PORT=3306
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=bmw_electric_cars
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Seeding

**Option 1: Complete Seeding (Recommended)**

```bash
cd backend
npm run seed-complete
```

**Option 2: Quick Sample Data**

```bash
cd backend
npm run quick-seed
```

**Option 3: CSV Data Only**

```bash
cd backend
npm run seed-data
```

### Expected Output

The complete seeding script will show:

```
🌱 Starting comprehensive database seeding...
==================================================
🔌 Connecting to database...
✅ Database connection established
🏗️  Ensuring table exists...
✅ Table ready
🗑️  Clearing existing data...
✅ Existing data cleared
📄 Reading CSV file: /path/to/CSV
📊 Parsed 103 records from CSV
💾 Inserting 103 records...
✅ Successfully inserted 103 records
📈 Total records in database: 103

📋 Sample data:
   1. Audi Q4 e-tron - Range: 400km, Price: €55,000
   2. BMW i4 - Range: 450km, Price: €65,000
   ...

📊 Database Statistics:
   Unique Brands: 15
   Range: 170km - 610km (avg: 350km)
   Price: €21,421 - €180,781 (avg: €54,000)

==================================================
🎉 Database seeding completed successfully!
🚀 You can now start the server and frontend
📡 Database connection closed
```

## Troubleshooting

### Connection Issues

- Verify database credentials in `.env`
- Ensure database server is running
- Check firewall settings for remote connections

### CSV File Issues

- The script will automatically fall back to sample data if CSV is missing
- CSV file should be located at: `BMW_Aptitude_Test_Test_Data_ElectricCarData.csv`

### Permission Issues

- Ensure the database user has CREATE, INSERT, DELETE permissions
- Check file system permissions for reading CSV file

## Database Schema

The seeding scripts create this table structure:

```sql
CREATE TABLE electric_cars (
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
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Next Steps

After successful seeding:

1. Start the backend server: `npm run dev`
2. Start the frontend: `npm start` (from frontend directory)
3. Access the application in your browser
