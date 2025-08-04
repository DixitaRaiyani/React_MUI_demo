import {
    ElectricCar as ElectricCarIcon,
    Euro as EuroIcon,
    Speed as SpeedIcon,
    TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import {
    Alert,
    AppBar,
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Grid,
    Toolbar,
    Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import carService from '../services/carService';

const Header = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load statistics
    useEffect(() => {
        const loadStats = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await carService.getStatistics();

                if (response.success) {
                    setStats(response.data);
                } else {
                    console.error('Failed to load statistics:', response.message);
                }
            } catch (error) {
                console.error('Error loading statistics:', error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    return (
        <>
            {/* Main Header */}
            <AppBar position="static" elevation={0}>
                <Toolbar>
                    <Avatar sx={{ mr: 2, bgcolor: 'white' }}>
                        <ElectricCarIcon color="primary" />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="div">
                            BMW Electric Cars DataGrid
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                            Advanced Electric Vehicle Data Management System
                        </Typography>
                    </Box>
                    <Chip
                        label="BMW IT Internship"
                        color="secondary"
                        variant="outlined"
                        sx={{
                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            borderColor: 'rgba(255, 255, 255, 0.3)'
                        }}
                    />
                </Toolbar>
            </AppBar>

            {/* Statistics Cards */}
            {!loading && stats && (
                <Box sx={{ bgcolor: 'background.default', py: 2 }}>
                    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3 }}>
                        <Grid container spacing={2}>
                            {/* Total Cars */}
                            <Grid item xs={12} sm={6} md={3}>
                                <Card className="stats-card">
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Avatar sx={{ mr: 2, bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                                            <ElectricCarIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" color="inherit">
                                                {stats.totalCars}
                                            </Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                                Total Cars
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Average Range */}
                            <Grid item xs={12} sm={6} md={3}>
                                <Card className="stats-card">
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Avatar sx={{ mr: 2, bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                                            <TrendingUpIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" color="inherit">
                                                {stats.averageRange} km
                                            </Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                                Avg Range
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Top Brands */}
                            <Grid item xs={12} sm={6} md={3}>
                                <Card className="stats-card">
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Avatar sx={{ mr: 2, bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                                            <SpeedIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" color="inherit">
                                                {stats.carsByBrand?.length || 0}
                                            </Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                                Brands
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Average Price */}
                            <Grid item xs={12} sm={6} md={3}>
                                <Card className="stats-card">
                                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Avatar sx={{ mr: 2, bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                                            <EuroIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" color="inherit">
                                                €{stats.averagePrice?.toLocaleString() || 0}
                                            </Typography>
                                            <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                                Avg Price
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            )}

            {/* Error Alert */}
            {error && (
                <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 1 }}>
                    <Alert severity="info" variant="outlined">
                        Statistics temporarily unavailable. Please ensure the backend server is running.
                    </Alert>
                </Box>
            )}

            {/* Loading State */}
            {loading && (
                <Box sx={{ bgcolor: 'background.default', py: 2 }}>
                    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, textAlign: 'center' }}>
                        <CircularProgress size={20} />
                        <Typography variant="body2" sx={{ ml: 1, display: 'inline' }}>
                            Loading statistics...
                        </Typography>
                    </Box>
                </Box>
            )}
        </>
    );
};

export default Header;
