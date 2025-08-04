import {
    Clear as ClearIcon,
    Delete as DeleteIcon,
    FilterList as FilterIcon,
    Refresh as RefreshIcon,
    Search as SearchIcon,
    Visibility as ViewIcon,
} from '@mui/icons-material';
import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    FormControl,
    Grid,
    IconButton,
    InputAdornment,
    MenuItem,
    Paper,
    Select,
    TextField,
    Tooltip,
    Typography
} from '@mui/material';
import { AgGridReact } from 'ag-grid-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import carService from '../services/carService';

// AG Grid Theme
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

const DataGrid = () => {
    const navigate = useNavigate();

    // State management
    const [rowData, setRowData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 50,
        total: 0,
        totalPages: 0,
    });

    // Filter state
    const [filters, setFilters] = useState({});
    const [filterOptions, setFilterOptions] = useState({});
    const [showFilters, setShowFilters] = useState(false);

    // Grid API reference
    const [gridApi, setGridApi] = useState(null);

    // Available filter types
    const filterTypes = [
        { value: 'contains', label: 'Contains' },
        { value: 'equals', label: 'Equals' },
        { value: 'startsWith', label: 'Starts With' },
        { value: 'endsWith', label: 'Ends With' },
        { value: 'isEmpty', label: 'Is Empty' },
        { value: 'greaterThan', label: 'Greater Than' },
        { value: 'lessThan', label: 'Less Than' },
    ];

    // Numeric columns for appropriate filter types
    const numericColumns = ['accelsec', 'topspeed_kmh', 'range_km', 'efficiency_whkm', 'fastcharge_kmh', 'seats', 'priceeuro'];

    // Action cell renderer
    const ActionCellRenderer = (params) => {
        const handleView = () => {
            navigate(`/car/${params.data.id}`);
        };

        const handleDelete = async () => {
            if (window.confirm(`Are you sure you want to delete ${params.data.brand} ${params.data.model}?`)) {
                try {
                    setLoading(true);
                    await carService.deleteCar(params.data.id);
                    await loadData(); // Reload data after deletion
                } catch (error) {
                    setError(`Failed to delete car: ${error.message}`);
                } finally {
                    setLoading(false);
                }
            }
        };

        return (
            <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="View Details">
                    <IconButton
                        size="small"
                        onClick={handleView}
                        className="action-button view"
                        color="primary"
                    >
                        <ViewIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                    <IconButton
                        size="small"
                        onClick={handleDelete}
                        className="action-button delete"
                        color="error"
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Box>
        );
    };

    // Column definitions
    const columnDefs = useMemo(() => [
        {
            headerName: 'Brand',
            field: 'brand',
            sortable: true,
            filter: true,
            width: 120,
            pinned: 'left',
        },
        {
            headerName: 'Model',
            field: 'model',
            sortable: true,
            filter: true,
            width: 200,
            pinned: 'left',
        },
        {
            headerName: 'Acceleration (0-100)',
            field: 'accelsec',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 150,
            valueFormatter: (params) => params.value ? `${params.value}s` : '-',
        },
        {
            headerName: 'Top Speed',
            field: 'topspeed_kmh',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 120,
            valueFormatter: (params) => params.value ? `${params.value} km/h` : '-',
        },
        {
            headerName: 'Range',
            field: 'range_km',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 100,
            valueFormatter: (params) => params.value ? `${params.value} km` : '-',
        },
        {
            headerName: 'Efficiency',
            field: 'efficiency_whkm',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 120,
            valueFormatter: (params) => params.value ? `${params.value} Wh/km` : '-',
        },
        {
            headerName: 'Fast Charge',
            field: 'fastcharge_kmh',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 120,
            valueFormatter: (params) => params.value ? `${params.value} km/h` : '-',
        },
        {
            headerName: 'Rapid Charge',
            field: 'rapidcharge',
            sortable: true,
            filter: true,
            width: 120,
            cellRenderer: (params) => (
                <Chip
                    label={params.value || 'No'}
                    color={params.value === 'Yes' ? 'success' : 'default'}
                    size="small"
                />
            ),
        },
        {
            headerName: 'Powertrain',
            field: 'powertrain',
            sortable: true,
            filter: true,
            width: 120,
        },
        {
            headerName: 'Plug Type',
            field: 'plugtype',
            sortable: true,
            filter: true,
            width: 140,
        },
        {
            headerName: 'Body Style',
            field: 'bodystyle',
            sortable: true,
            filter: true,
            width: 120,
        },
        {
            headerName: 'Segment',
            field: 'segment',
            sortable: true,
            filter: true,
            width: 100,
        },
        {
            headerName: 'Seats',
            field: 'seats',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 80,
        },
        {
            headerName: 'Price (€)',
            field: 'priceeuro',
            sortable: true,
            filter: 'agNumberColumnFilter',
            width: 120,
            valueFormatter: (params) => params.value ? `€${params.value.toLocaleString()}` : '-',
        },
        {
            headerName: 'Date',
            field: 'date',
            sortable: true,
            filter: 'agDateColumnFilter',
            width: 120,
            valueFormatter: (params) => params.value ? new Date(params.value).toLocaleDateString() : '-',
        },
        {
            headerName: 'Actions',
            field: 'actions',
            cellRenderer: ActionCellRenderer,
            width: 100,
            pinned: 'right',
            sortable: false,
            filter: false,
        },
    ], []);

    // Grid options
    const defaultColDef = useMemo(() => ({
        sortable: true,
        filter: true,
        resizable: true,
        floatingFilter: false,
    }), []);

    // Load data function
    const loadData = useCallback(async (params = {}) => {
        try {
            setLoading(true);
            setError(null);

            const searchParams = {
                page: pagination.page,
                limit: pagination.limit,
                search: searchTerm,
                sortBy: 'id',
                sortOrder: 'ASC',
                filters: filters,
                ...params,
            };

            const response = await carService.getCars(searchParams);

            if (response.success) {
                setRowData(response.data || []);
                setPagination(response.pagination || {});
            } else {
                throw new Error(response.message || 'Failed to load data');
            }
        } catch (error) {
            console.error('Error loading data:', error);
            setError(error.message || 'Failed to load car data');
            setRowData([]);
        } finally {
            setLoading(false);
        }
    }, [pagination.page, pagination.limit, searchTerm, filters]);

    // Load filter options
    const loadFilterOptions = useCallback(async () => {
        const columns = ['brand', 'powertrain', 'plugtype', 'bodystyle', 'segment', 'rapidcharge'];
        const options = {};

        try {
            for (const column of columns) {
                const response = await carService.getFilterOptions(column);
                if (response.success) {
                    options[column] = response.data || [];
                }
            }
            setFilterOptions(options);
        } catch (error) {
            console.error('Error loading filter options:', error);
        }
    }, []);

    // Handle search
    const handleSearch = useCallback((value) => {
        setSearchTerm(value);
        setPagination(prev => ({ ...prev, page: 1 }));
    }, []);

    // Handle filter change
    const handleFilterChange = useCallback((column, type, value) => {
        setFilters(prev => ({
            ...prev,
            [column]: { type, value }
        }));
        setPagination(prev => ({ ...prev, page: 1 }));
    }, []);

    // Clear filters
    const clearFilters = useCallback(() => {
        setFilters({});
        setSearchTerm('');
        setPagination(prev => ({ ...prev, page: 1 }));
    }, []);

    // Grid ready handler
    const onGridReady = useCallback((params) => {
        setGridApi(params.api);
    }, []);

    // Load data on mount and when dependencies change
    useEffect(() => {
        loadData();
    }, [loadData]);

    // Load filter options on mount
    useEffect(() => {
        loadFilterOptions();
    }, [loadFilterOptions]);

    // Render filter controls
    const renderFilterControls = () => {
        const filterableColumns = [
            { field: 'brand', label: 'Brand' },
            { field: 'powertrain', label: 'Powertrain' },
            { field: 'plugtype', label: 'Plug Type' },
            { field: 'bodystyle', label: 'Body Style' },
            { field: 'segment', label: 'Segment' },
            { field: 'rapidcharge', label: 'Rapid Charge' },
            { field: 'range_km', label: 'Range (km)' },
            { field: 'priceeuro', label: 'Price (€)' },
        ];

        return (
            <Grid container spacing={2} sx={{ mt: 1 }}>
                {filterableColumns.map((column) => {
                    const isNumeric = numericColumns.includes(column.field);
                    const hasOptions = filterOptions[column.field];
                    const currentFilter = filters[column.field] || {};

                    return (
                        <Grid item xs={12} sm={6} md={3} key={column.field}>
                            <Box>
                                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                    {column.label}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <FormControl size="small" sx={{ minWidth: 100 }}>
                                        <Select
                                            value={currentFilter.type || 'contains'}
                                            onChange={(e) => handleFilterChange(column.field, e.target.value, currentFilter.value)}
                                        >
                                            {filterTypes
                                                .filter(type => isNumeric ?
                                                    ['equals', 'greaterThan', 'lessThan', 'isEmpty'].includes(type.value) :
                                                    true
                                                )
                                                .map((type) => (
                                                    <MenuItem key={type.value} value={type.value}>
                                                        {type.label}
                                                    </MenuItem>
                                                ))}
                                        </Select>
                                    </FormControl>

                                    {currentFilter.type !== 'isEmpty' && (
                                        hasOptions ? (
                                            <FormControl size="small" sx={{ minWidth: 120 }}>
                                                <Select
                                                    value={currentFilter.value || ''}
                                                    onChange={(e) => handleFilterChange(column.field, currentFilter.type || 'contains', e.target.value)}
                                                    displayEmpty
                                                >
                                                    <MenuItem value="">All</MenuItem>
                                                    {filterOptions[column.field].map((option) => (
                                                        <MenuItem key={option} value={option}>
                                                            {option}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        ) : (
                                            <TextField
                                                size="small"
                                                placeholder={`Filter ${column.label.toLowerCase()}`}
                                                value={currentFilter.value || ''}
                                                onChange={(e) => handleFilterChange(column.field, currentFilter.type || 'contains', e.target.value)}
                                                type={isNumeric ? 'number' : 'text'}
                                                sx={{ minWidth: 120 }}
                                            />
                                        )
                                    )}
                                </Box>
                            </Box>
                        </Grid>
                    );
                })}
            </Grid>
        );
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                    BMW Electric Cars DataGrid
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Explore and manage electric vehicle data with advanced search and filtering capabilities
                </Typography>
            </Box>

            {/* Search and Filter Bar */}
            <Paper className="search-filter-bar">
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            placeholder="Search cars by brand, model, powertrain..."
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                ),
                                endAdornment: searchTerm && (
                                    <InputAdornment position="end">
                                        <IconButton
                                            size="small"
                                            onClick={() => handleSearch('')}
                                        >
                                            <ClearIcon />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                            <Button
                                variant="outlined"
                                startIcon={<FilterIcon />}
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                Filters
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<RefreshIcon />}
                                onClick={() => loadData()}
                            >
                                Refresh
                            </Button>
                            {(Object.keys(filters).length > 0 || searchTerm) && (
                                <Button
                                    variant="outlined"
                                    startIcon={<ClearIcon />}
                                    onClick={clearFilters}
                                >
                                    Clear All
                                </Button>
                            )}
                        </Box>
                    </Grid>
                </Grid>

                {/* Filter Controls */}
                {showFilters && renderFilterControls()}

                {/* Active Filters Display */}
                {Object.keys(filters).length > 0 && (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                            Active Filters:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {Object.entries(filters).map(([column, filter]) => (
                                <Chip
                                    key={column}
                                    label={`${column}: ${filter.type} "${filter.value}"`}
                                    onDelete={() => {
                                        const newFilters = { ...filters };
                                        delete newFilters[column];
                                        setFilters(newFilters);
                                    }}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                />
                            ))}
                        </Box>
                    </Box>
                )}
            </Paper>

            {/* Error Alert */}
            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            {/* Data Grid */}
            <Paper className="bmw-datagrid">
                {loading ? (
                    <Box className="loading-container">
                        <CircularProgress />
                    </Box>
                ) : (
                    <div className="ag-theme-alpine" style={{ height: 600, width: '100%' }}>
                        <AgGridReact
                            rowData={rowData}
                            columnDefs={columnDefs}
                            defaultColDef={defaultColDef}
                            pagination={true}
                            paginationPageSize={pagination.limit}
                            suppressPaginationPanel={false}
                            onGridReady={onGridReady}
                            rowSelection="single"
                            animateRows={true}
                            enableCellTextSelection={true}
                            suppressRowClickSelection={true}
                        />
                    </div>
                )}
            </Paper>

            {/* Pagination Info */}
            {!loading && rowData.length > 0 && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                        Showing {rowData.length} of {pagination.total} cars
                        {pagination.totalPages > 1 && ` (Page ${pagination.page} of ${pagination.totalPages})`}
                    </Typography>
                </Box>
            )}
        </Box>
    );
};

export default DataGrid;
