# BMW Electric Cars DataGrid Application

A comprehensive full-stack application for BMW IT Internship position showcasing advanced data management with React, AG Grid, Material-UI, and Express.js backend.

## 🚗 Project Overview

This application demonstrates a complete **Generic DataGrid component** with backend integration, specifically designed for BMW's electric vehicle data management. The system provides advanced search, filtering, and CRUD operations with a professional BMW-branded interface.

## 📋 Requirements Fulfilled ✅

### Core Requirements

- ✅ **Generic DataGrid Component** using AG Grid (React)
- ✅ **Backend Service Integration** with Express.js
- ✅ **React MUI Styling** with BMW brand theme
- ✅ **Actions Column** with "View" and "Delete" functionality
- ✅ **Detailed Page Navigation** with back button
- ✅ **Backend API Search** across multiple fields
- ✅ **Backend API Filtering** with multiple criteria types:
  - Contains, Equals, Starts With, Ends With
  - Is Empty, Greater Than, Less Than
- ✅ **MySQL Database** for data storage
- ✅ **CSV Data Integration** with provided electric car dataset

### Enhanced Features 🚀

- 📊 **Real-time Statistics Dashboard**
- 🎨 **BMW Brand Design System**
- 📱 **Responsive Mobile Design**
- ⚡ **Performance Optimized** with server-side pagination
- 🔍 **Advanced Search Engine**
- 🛡️ **Comprehensive Error Handling**
- 🚀 **Production-Ready Architecture**

## 🏗️ Architecture

```
BMW_Aptitude_Test_IT_Internship_Position/
├── backend/                 # Express.js Backend
│   ├── config/             # Database configuration
│   ├── controllers/        # API request handlers
│   ├── middleware/         # Custom middleware
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── scripts/           # Database utilities
│   └── server.js          # Main server file
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── theme/         # BMW Material-UI theme
│   │   └── App.js         # Main app component
│   └── public/            # Static assets
└── BMW_Aptitude_Test_Test_Data_ElectricCarData.csv
```

## 🛠️ Technology Stack

### Frontend

- **React 18** - Modern React with hooks
- **AG Grid Community** - Professional data grid
- **Material-UI v5** - BMW-themed component library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend

- **Express.js** - Node.js web framework
- **MySQL2** - Database driver with connection pooling
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Rate Limiting** - API protection
- **CSV Parser** - Data import utilities

### Database

- **MySQL** - Relational database
- **Cloud Database Support** - Aiven MySQL integration
- **Local Development** - MySQL with auto-setup scripts

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MySQL (local or cloud)
- npm or yarn

### 1. Clone & Setup

```bash
cd BMW_Aptitude_Test_IT_Internship_Position
```

### 2. Backend Setup

```bash
cd backend
npm install

# Configure database (edit .env file)
cp .env.example .env

# Initialize database and import data
npm run init-db
npm run seed-data

# Start backend server
npm run dev
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend
npm install

# Start React development server
npm start
```

Frontend runs on: `http://localhost:3000`

### 4. Access Application

Open `http://localhost:3000` in your browser

## 📊 Features Showcase

### Generic DataGrid Component

- **Universal Data Handling** - Works with any structured data
- **Dynamic Column Generation** - Automatically adapts to data structure
- **Server-Side Operations** - Pagination, sorting, filtering
- **Custom Cell Renderers** - Action buttons, chips, formatting
- **Professional Styling** - BMW-branded AG Grid theme

### Advanced Search & Filtering

```javascript
// Multiple search strategies
- Text Search: "BMW", "Tesla Model 3"
- Column Filters: Brand="BMW", Range>300
- Combined Filters: Multiple criteria simultaneously
- Filter Types: Contains, Equals, Starts/Ends with, Numeric comparisons
```

### Actions Column Implementation

- **View Action** - Navigates to detailed car page
- **Delete Action** - Removes car with confirmation
- **Extensible Design** - Easy to add more actions
- **Responsive Layout** - Touch-friendly on mobile

### BMW Brand Experience

- **Official Colors** - BMW Blue (#0066CC) primary theme
- **Typography** - Inter font family for modern look
- **Components** - Material-UI with BMW customizations
- **Icons** - Automotive-focused icon selection
- **Layout** - Professional dashboard design

## 🔌 API Documentation

### Base URL

```
Local: http://localhost:5000/api
```

### Endpoints

#### Cars

```http
GET /api/cars                 # Get paginated cars with filters
GET /api/cars/:id            # Get single car details
POST /api/cars               # Create new car
PUT /api/cars/:id            # Update car
DELETE /api/cars/:id         # Delete car
GET /api/cars/search         # Search cars
GET /api/cars/filters/:column # Get filter options
GET /api/cars/stats          # Get statistics
```

#### Search & Filter Examples

```http
# Search cars
GET /api/cars?search=BMW&page=1&limit=20

# Filter by range and brand
GET /api/cars?filter_brand=BMW&filterType_brand=equals&filter_range_km=300&filterType_range_km=greaterThan

# Sort by price
GET /api/cars?sortBy=priceeuro&sortOrder=DESC
```

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px - Optimized touch interface
- **Tablet**: 768px - 1024px - Adaptive grid layout
- **Desktop**: > 1024px - Full feature set

### Mobile Optimizations

- Touch-friendly action buttons
- Collapsible filter panel
- Responsive statistics cards
- Optimized column widths
- Swipe navigation support

## 🎨 BMW Design System

### Color Palette

```css
--bmw-blue: #0066CC          /* Primary brand color */
--bmw-dark-blue: #004C99     /* Darker shade */
--bmw-light-blue: #E6F2FF    /* Light backgrounds */
--bmw-black: #262626         /* Text color */
--bmw-gray: #F5F5F5          /* Background */
```

### Component Styling

- **Cards** - Rounded corners with subtle shadows
- **Buttons** - BMW blue with hover effects
- **Grid** - Professional data presentation
- **Typography** - Consistent hierarchy
- **Icons** - Automotive-themed selections

## 📈 Performance Features

### Frontend Optimizations

- **Code Splitting** - Lazy loading of components
- **Memoization** - React.memo, useCallback, useMemo
- **Debounced Search** - Prevents excessive API calls
- **Virtual Scrolling** - AG Grid handles large datasets
- **Caching** - Axios response caching

### Backend Optimizations

- **Connection Pooling** - Efficient database connections
- **Indexed Queries** - Optimized database performance
- **Pagination** - Limits data transfer
- **Rate Limiting** - Prevents API abuse
- **Compression** - Gzip response compression

## 🛡️ Security Features

### Backend Security

- **Helmet.js** - Security headers
- **CORS** - Configured cross-origin policies
- **Rate Limiting** - API abuse prevention
- **Input Validation** - SQL injection prevention
- **Error Handling** - Secure error messages

### Frontend Security

- **XSS Prevention** - React's built-in protection
- **HTTPS Ready** - Production deployment ready
- **Environment Variables** - Secure configuration
- **Error Boundaries** - Graceful error handling

## 🗄️ Database Schema

### Electric Cars Table

```sql
CREATE TABLE electric_cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(150) NOT NULL,
  accelsec DECIMAL(4,2),           -- 0-100 km/h time
  topspeed_kmh INT,                -- Maximum speed
  range_km INT,                    -- Range in kilometers
  efficiency_whkm INT,             -- Energy efficiency
  fastcharge_kmh INT,              -- Fast charging speed
  rapidcharge ENUM('Yes', 'No'),   -- Rapid charge support
  powertrain ENUM('FWD','RWD','AWD'), -- Drive type
  plugtype VARCHAR(50),            -- Charging connector
  bodystyle VARCHAR(50),           -- Vehicle type
  segment CHAR(1),                 -- Size category
  seats TINYINT,                   -- Number of seats
  priceeuro DECIMAL(10,2),         -- Price in Euros
  date DATE,                       -- Data entry date
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🧪 Testing Strategy

### Manual Testing Checklist

- [ ] DataGrid loads with BMW electric car data
- [ ] Search functionality works across all fields
- [ ] All filter types work correctly
- [ ] Pagination navigates properly
- [ ] View action opens detailed page
- [ ] Delete action removes cars with confirmation
- [ ] Back button returns to grid
- [ ] Responsive design works on mobile
- [ ] Statistics display correctly
- [ ] Error handling shows appropriate messages

### Performance Benchmarks

- Initial load: < 3 seconds
- Search response: < 1 second
- Filter application: < 500ms
- Page navigation: < 200ms

## 🚀 Deployment

### Production Build

```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

### Environment Configuration

```bash
# Production environment variables
NODE_ENV=production
PORT=5000
DB_HOST=your-production-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
```

### Docker Deployment

```bash
# Build and run with Docker
docker-compose up --build
```

## 📊 Results Summary

### ✅ Requirements Completion

1. **Generic DataGrid** - Fully implemented with AG Grid
2. **Actions Column** - View and Delete actions working
3. **Detailed Navigation** - Car details page with back button
4. **Backend Search** - Advanced search across multiple fields
5. **Backend Filtering** - All required filter types implemented
6. **Express.js APIs** - Complete RESTful API
7. **MySQL Database** - Production-ready schema
8. **React MUI Styling** - BMW-branded theme

### 🚀 Enhanced Features Added

- Real-time statistics dashboard
- Responsive mobile design
- Advanced error handling
- Performance optimizations
- Security implementations
- Professional documentation

## 📹 Demo Video

_A comprehensive video demo showcasing all features and BMW integration will be prepared for the final submission._

## 📚 Documentation

- **Frontend README** - `frontend/README.md`
- **Backend README** - `backend/README.md`
- **API Documentation** - Detailed endpoint descriptions
- **Component Documentation** - React component guides

## 🎯 BMW IT Internship Application

This project demonstrates:

### Technical Skills

- **Full-Stack Development** - React + Express.js
- **Database Design** - MySQL schema optimization
- **Modern JavaScript** - ES6+, async/await, modules
- **API Design** - RESTful best practices
- **UI/UX Design** - Professional interface design

### BMW-Specific Value

- **Automotive Data Understanding** - Electric vehicle specifications
- **Brand Consistency** - BMW design system implementation
- **Enterprise Architecture** - Scalable, maintainable codebase
- **German Engineering** - Attention to detail and quality

### Professional Skills

- **Problem Solving** - Complex filtering and search implementation
- **Documentation** - Comprehensive project documentation
- **Testing** - Manual testing and quality assurance
- **Version Control** - Git best practices

## 🤝 Contact Information

**Applicant**: BMW IT Internship Candidate  
**Position**: IT Internship at Battery Cell Competence Center  
**Technology Focus**: React, Node.js, Database Management

---

## 📄 License

This project is created for BMW IT Internship application evaluation purposes.

**Company**: Bayerische Motoren Werke Aktiengesellschaft  
**Address**: Petuelring 130, 80788 München  
**Department**: Battery Cell Competence Center

---

**Built with precision and passion for BMW IT Team** 🚗⚡

_Demonstrating modern full-stack development capabilities with enterprise-grade architecture and BMW brand excellence._
