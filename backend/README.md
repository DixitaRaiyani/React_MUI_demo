# BMW Electric Cars Backend API

A comprehensive Express.js backend service for the BMW Electric Cars DataGrid application, providing RESTful APIs for managing electric vehicle data with advanced search, filtering, and pagination capabilities.

## 🚗 Features

- **Complete CRUD Operations** - Create, Read, Update, Delete electric car records
- **Advanced Search** - Search across multiple fields (brand, model, powertrain, etc.)
- **Flexible Filtering** - Support for multiple filter types:
  - `equals` - Exact match
  - `contains` - Partial match
  - `startsWith` - Prefix match
  - `endsWith` - Suffix match
  - `isEmpty` - Check for null/empty values
  - `greaterThan` / `lessThan` - Numeric comparisons
- **Pagination** - Efficient data loading with customizable page sizes
- **Sorting** - Sort by any column in ascending or descending order
- **Statistics** - Get insights about the car data
- **MySQL Integration** - Robust database operations with connection pooling
- **Security** - Rate limiting, CORS protection, and input validation
- **Error Handling** - Comprehensive error handling and logging

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` file with your database credentials:

```env
NODE_ENV=development
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=bmw_electric_cars

# Security
JWT_SECRET=your_jwt_secret_key_here
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

### 3. Database Setup

Initialize the database and create tables:

```bash
npm run init-db
```

### 4. Seed Data

Import the electric car data from CSV:

```bash
npm run seed-data
```

### 5. Start the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000`

## 📚 API Endpoints

### Health Check

```http
GET /api/health
```

### Cars Endpoints

#### Get All Cars (with pagination, search, and filtering)

```http
GET /api/cars?page=1&limit=20&search=bmw&sortBy=brand&sortOrder=ASC
```

**Query Parameters:**

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50)
- `search` - Search term
- `sortBy` - Column to sort by
- `sortOrder` - ASC or DESC
- `filter_{column}` - Filter value for specific column
- `filterType_{column}` - Filter type (equals, contains, startsWith, etc.)

**Example with filters:**

```http
GET /api/cars?page=1&limit=10&filter_brand=BMW&filterType_brand=equals&filter_range_km=300&filterType_range_km=greaterThan
```

#### Get Single Car

```http
GET /api/cars/:id
```

#### Create Car

```http
POST /api/cars
Content-Type: application/json

{
  "brand": "BMW",
  "model": "iX3",
  "range_km": 360,
  "priceeuro": 68040,
  "powertrain": "RWD"
}
```

#### Update Car

```http
PUT /api/cars/:id
Content-Type: application/json

{
  "range_km": 380,
  "priceeuro": 65000
}
```

#### Delete Car

```http
DELETE /api/cars/:id
```

#### Search Cars

```http
GET /api/cars/search?q=electric&limit=20
```

#### Get Filter Options

```http
GET /api/cars/filters/:column
```

Supported columns: `brand`, `powertrain`, `plugtype`, `bodystyle`, `segment`, `rapidcharge`

#### Get Statistics

```http
GET /api/cars/stats
```

## 🗂️ Database Schema

The `electric_cars` table includes the following fields:

| Field           | Type          | Description                      |
| --------------- | ------------- | -------------------------------- |
| id              | INT           | Primary key (auto-increment)     |
| brand           | VARCHAR(100)  | Car manufacturer                 |
| model           | VARCHAR(150)  | Car model                        |
| accelsec        | DECIMAL(4,2)  | 0-100 km/h acceleration time     |
| topspeed_kmh    | INT           | Maximum speed in km/h            |
| range_km        | INT           | Range in kilometers              |
| efficiency_whkm | INT           | Energy efficiency in Wh/km       |
| fastcharge_kmh  | INT           | Fast charging speed              |
| rapidcharge     | ENUM          | Rapid charge capability (Yes/No) |
| powertrain      | ENUM          | Drive type (FWD/RWD/AWD)         |
| plugtype        | VARCHAR(50)   | Charging plug type               |
| bodystyle       | VARCHAR(50)   | Vehicle body style               |
| segment         | CHAR(1)       | Vehicle segment (A, B, C, D, F)  |
| seats           | TINYINT       | Number of seats                  |
| priceeuro       | DECIMAL(10,2) | Price in Euros                   |
| date            | DATE          | Data entry date                  |

## 🔧 Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   └── carController.js     # Request handlers
├── middleware/
│   └── errorHandler.js      # Error handling middleware
├── routes/
│   └── carRoutes.js         # API routes definition
├── scripts/
│   ├── initDatabase.js      # Database initialization
│   └── seedData.js          # CSV data import
├── services/
│   └── carService.js        # Business logic
├── .env.example             # Environment variables template
├── package.json             # Dependencies and scripts
└── server.js                # Main application file
```

## 🔍 Filter Types Reference

| Filter Type          | Description    | Example                             |
| -------------------- | -------------- | ----------------------------------- |
| `equals`             | Exact match    | `brand = "BMW"`                     |
| `contains`           | Partial match  | `model LIKE "%X3%"`                 |
| `startsWith`         | Prefix match   | `brand LIKE "BM%"`                  |
| `endsWith`           | Suffix match   | `model LIKE "%3"`                   |
| `isEmpty`            | Null or empty  | `field IS NULL OR field = ""`       |
| `isNotEmpty`         | Not null/empty | `field IS NOT NULL AND field != ""` |
| `greaterThan`        | Numeric >      | `price > 50000`                     |
| `lessThan`           | Numeric <      | `range < 300`                       |
| `greaterThanOrEqual` | Numeric >=     | `range >= 400`                      |
| `lessThanOrEqual`    | Numeric <=     | `price <= 70000`                    |

## 🛡️ Security Features

- **Rate Limiting** - Prevents API abuse
- **CORS Protection** - Configurable cross-origin requests
- **Input Validation** - Validates and sanitizes input data
- **SQL Injection Prevention** - Uses parameterized queries
- **Error Handling** - Secure error messages without exposing sensitive data

## 🚀 Performance Features

- **Connection Pooling** - Efficient database connections
- **Indexed Queries** - Optimized database performance
- **Pagination** - Efficient data loading
- **Query Optimization** - Optimized search and filter queries

## 📊 Sample API Responses

### Get Cars Response

```json
{
  "success": true,
  "message": "Cars retrieved successfully",
  "data": [
    {
      "id": 1,
      "brand": "Tesla",
      "model": "Model 3 Long Range Dual Motor",
      "accelsec": 4.6,
      "topspeed_kmh": 233,
      "range_km": 450,
      "efficiency_whkm": 161,
      "fastcharge_kmh": 940,
      "rapidcharge": "Yes",
      "powertrain": "AWD",
      "plugtype": "Type 2 CCS",
      "bodystyle": "Sedan",
      "segment": "D",
      "seats": 5,
      "priceeuro": 55480,
      "date": "2016-08-24"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 104,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Statistics Response

```json
{
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "totalCars": 104,
    "carsByBrand": [
      { "brand": "BMW", "count": 15 },
      { "brand": "Tesla", "count": 12 }
    ],
    "carsByPowertrain": [
      { "powertrain": "RWD", "count": 45 },
      { "powertrain": "AWD", "count": 35 }
    ],
    "averageRange": 325,
    "averagePrice": 52480,
    "priceRange": {
      "min": 21421,
      "max": 180781
    }
  }
}
```

## 🐛 Troubleshooting

### Database Connection Issues

1. Verify MySQL is running: `brew services start mysql` (macOS)
2. Check credentials in `.env` file
3. Ensure user has proper database privileges
4. Test connection: `mysql -u root -p`

### Common Errors

- **ER_ACCESS_DENIED_ERROR**: Wrong database credentials
- **ER_NO_SUCH_TABLE**: Run `npm run init-db` first
- **ECONNREFUSED**: MySQL server not running

## 📝 Development

### Adding New Features

1. Add routes in `routes/carRoutes.js`
2. Implement controllers in `controllers/carController.js`
3. Add business logic in `services/carService.js`
4. Update database schema if needed

### Running Tests

```bash
# Add test framework and run tests
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is part of the BMW IT Internship aptitude test.

---

**Built with ❤️ for BMW IT Internship Application**
