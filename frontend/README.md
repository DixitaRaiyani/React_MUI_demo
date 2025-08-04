# BMW Electric Cars DataGrid Frontend

A modern React application built with AG Grid and Material-UI for managing and exploring BMW electric vehicle data.

## 🚗 Features

### Core Requirements Met ✅

- **Generic DataGrid Component** - Handles any structural data with N columns
- **Actions Column** - Includes "View" and "Delete" actions by default
- **Detailed View Page** - Navigate to car details with back button
- **Backend API Search** - Advanced search across multiple fields
- **Backend API Filtering** - Support for multiple filter types:
  - Contains, Equals, Starts With, Ends With
  - Is Empty, Greater Than, Less Than
- **Material-UI Styling** - BMW-branded theme and components

### Enhanced Features 🚀

- **Real-time Statistics Dashboard** - Overview cards with key metrics
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Advanced AG Grid Features**:
  - Server-side pagination
  - Column sorting
  - Row selection
  - Cell text selection
  - Animated rows
- **BMW Brand Theme** - Official colors and typography
- **Error Handling** - Comprehensive error states and loading indicators
- **Performance Optimized** - Efficient data loading and caching

## 🛠️ Technology Stack

- **React 18** - Modern React with hooks
- **AG Grid Community** - Professional data grid
- **Material-UI v5** - React component library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Emotion** - CSS-in-JS styling

## 📦 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on port 5000

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file (optional - uses proxy by default):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## 🏗️ Project Structure

```
frontend/
├── public/
│   ├── index.html          # HTML template with BMW branding
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/
│   │   ├── DataGrid.js     # Main DataGrid component with AG Grid
│   │   ├── CarDetails.js   # Detailed car view page
│   │   └── Header.js       # Header with statistics
│   ├── services/
│   │   └── carService.js   # API service layer
│   ├── theme/
│   │   └── theme.js        # BMW Material-UI theme
│   ├── App.js              # Main app component with routing
│   ├── index.js            # React root
│   └── index.css           # Global styles & AG Grid customization
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🎨 BMW Brand Design

### Color Palette

- **Primary Blue**: `#0066CC` (BMW Blue)
- **Dark Blue**: `#004C99`
- **Light Blue**: `#E6F2FF`
- **Black**: `#262626`
- **Gray**: `#F5F5F5`

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## 📊 Components Overview

### DataGrid Component

**File**: `src/components/DataGrid.js`

**Features**:

- AG Grid integration with BMW theme
- Server-side pagination (50 items per page)
- Advanced search across multiple fields
- Column-specific filtering with multiple filter types
- Actions column with View/Delete buttons
- Responsive design with mobile optimization
- Real-time data updates

**Filter Types Supported**:

- **Text Filters**: Contains, Equals, Starts With, Ends With, Is Empty
- **Numeric Filters**: Equals, Greater Than, Less Than, Is Empty
- **Dropdown Filters**: For categorical data (Brand, Powertrain, etc.)

### CarDetails Component

**File**: `src/components/CarDetails.js`

**Features**:

- Detailed car information display
- Key specifications cards
- Technical specifications table
- Performance summary section
- Back navigation to DataGrid
- Responsive layout

### Header Component

**File**: `src/components/Header.js`

**Features**:

- BMW-branded app bar
- Real-time statistics cards
- Loading and error states
- Responsive statistics grid

## 🔌 API Integration

### CarService Class

**File**: `src/services/carService.js`

**Methods**:

- `getCars(params)` - Get paginated cars with search/filters
- `getCarById(id)` - Get single car details
- `createCar(data)` - Create new car (future feature)
- `updateCar(id, data)` - Update car (future feature)
- `deleteCar(id)` - Delete car
- `searchCars(query)` - Search cars
- `getFilterOptions(column)` - Get filter dropdown options
- `getStatistics()` - Get dashboard statistics

### Error Handling

- Automatic retry on network errors
- User-friendly error messages
- Loading states for all operations
- Graceful degradation when backend is unavailable

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Responsive Features

- Adaptive grid columns
- Collapsible filter panel
- Touch-friendly buttons
- Optimized font sizes
- Responsive statistics cards

## 🎯 AG Grid Configuration

### Column Definitions

```javascript
const columnDefs = [
  { headerName: "Brand", field: "brand", pinned: "left", sortable: true },
  { headerName: "Model", field: "model", pinned: "left", sortable: true },
  { headerName: "Range", field: "range_km", filter: "agNumberColumnFilter" },
  { headerName: "Price", field: "priceeuro", valueFormatter: priceFormatter },
  { headerName: "Actions", cellRenderer: ActionCellRenderer, pinned: "right" },
];
```

### Grid Features Enabled

- Row selection (single)
- Animated rows
- Cell text selection
- Floating filters (optional)
- Custom cell renderers
- Column resizing
- Auto-sizing columns

## 🔧 Development Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (not recommended)
npm run eject
```

## 🌐 Production Build

```bash
# Create optimized production build
npm run build

# Serve build locally for testing
npx serve -s build
```

## 🚀 Deployment Options

### Static Hosting

- **Netlify**: Connect GitHub repo for auto-deployment
- **Vercel**: Zero-config deployment
- **AWS S3**: Static website hosting
- **GitHub Pages**: Free hosting for public repos

### Docker Deployment

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npx", "serve", "-s", "build", "-l", "3000"]
```

## 🔍 Testing

### Manual Testing Checklist

- [ ] DataGrid loads with car data
- [ ] Search functionality works
- [ ] Filters apply correctly
- [ ] Pagination works
- [ ] View action navigates to details
- [ ] Delete action removes cars
- [ ] Back button returns to grid
- [ ] Responsive design on mobile
- [ ] Statistics load correctly
- [ ] Error handling works

### Performance Testing

- Initial load time < 3 seconds
- Search response < 1 second
- Smooth scrolling with 1000+ rows
- Memory usage remains stable

## 🐛 Troubleshooting

### Common Issues

**1. API Connection Failed**

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Verify proxy configuration in package.json
"proxy": "http://localhost:5000"
```

**2. AG Grid Styles Not Loading**

```javascript
// Ensure CSS imports are in correct order
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
```

**3. Material-UI Theme Issues**

```javascript
// Verify ThemeProvider wraps App component
<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

## 📈 Performance Optimization

### Implemented Optimizations

- React.memo for component memoization
- useCallback for function memoization
- useMemo for expensive calculations
- Debounced search input
- Pagination to limit data loading
- Efficient re-renders with proper dependencies

### Future Optimizations

- Virtual scrolling for large datasets
- Service worker for offline support
- Code splitting with React.lazy
- Image optimization for car photos
- CDN integration for assets

## 🔮 Future Enhancements

### Planned Features

- [ ] Car photo gallery
- [ ] Advanced analytics dashboard
- [ ] Export data to CSV/PDF
- [ ] Dark/light theme toggle
- [ ] Offline support with PWA
- [ ] Real-time data updates with WebSocket
- [ ] Comparison tool for multiple cars
- [ ] User preferences and saved filters
- [ ] Advanced charting with Chart.js
- [ ] Integration with BMW APIs

### BMW Integration Ideas

- [ ] BMW ConnectedDrive integration
- [ ] Charging station finder
- [ ] Carbon footprint calculator
- [ ] BMW i models showcase
- [ ] Virtual showroom experience

## 📄 License

This project is part of the BMW IT Internship aptitude test.

---

**Built with ❤️ for BMW IT Internship Application**

_Showcasing modern React development with AG Grid and Material-UI for enterprise-grade data management applications._
