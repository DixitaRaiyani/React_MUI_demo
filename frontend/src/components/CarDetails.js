import {
    ArrowBack as ArrowBackIcon,
    BatteryChargingFull as BatteryIcon,
    DateRange as DateIcon,
    ElectricCar as ElectricCarIcon,
    Euro as EuroIcon,
    Settings as SettingsIcon,
    Speed as SpeedIcon,
} from '@mui/icons-material';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import carService from '../services/carService';

const CarDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load car details
    useEffect(() => {
        const loadCarDetails = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await carService.getCarById(id);

                if (response.success) {
                    setCar(response.data);
                } else {
                    setError(response.message || 'Failed to load car details');
                }
            } catch (error) {
                console.error('Error loading car details:', error);
                setError(error.message || 'Failed to load car details');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadCarDetails();
        }
    }, [id]);

    // Handle back navigation
    const handleBack = () => {
        navigate('/');
    };

    // Loading state
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    // Error state
    if (error) {
        return (
            <Box sx={{ p: 3 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    sx={{ mb: 2 }}
                >
                    Back to DataGrid
                </Button>
                <Alert severity="error">
                    {error}
                </Alert>
            </Box>
        );
    }

    // car found
    if (!car) {
        return (
            <Box sx={{ p: 3 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    sx={{ mb: 2 }}
                >
                    Back to DataGrid
                </Button>
                <Alert severity="warning">
                    Car not found
                </Alert>
            </Box>
        );
    }

    // Utility function to format values
    const formatValue = (value, unit = '', defaultText = 'Not specified') => {
        if (value === null || value === undefined || value === '') {
            return defaultText;
        }
        return `${value}${unit}`;
    };

    // Key specifications for quick overview
    const keySpecs = [
        {
            label: 'Range',
            value: formatValue(car.range_km, ' km'),
            icon: <BatteryIcon color="success" />,
            color: 'success',
        },
        {
            label: 'Top Speed',
            value: formatValue(car.topspeed_kmh, ' km/h'),
            icon: <SpeedIcon color="primary" />,
            color: 'primary',
        },
        {
            label: 'Acceleration',
            value: formatValue(car.accelsec, 's (0-100 km/h)'),
            icon: <SpeedIcon color="warning" />,
            color: 'warning',
        },
        {
            label: 'Price',
            value: car.priceeuro ? `€${car.priceeuro.toLocaleString()}` : 'Not specified',
            icon: <EuroIcon color="error" />,
            color: 'error',
        },
    ];

    // Detailed specifications
    const detailSpecs = [
        { label: 'Brand', value: car.brand },
        { label: 'Model', value: car.model },
        { label: 'Powertrain', value: car.powertrain },
        { label: 'Body Style', value: car.bodystyle },
        { label: 'Segment', value: car.segment },
        { label: 'Number of Seats', value: car.seats },
        { label: 'Plug Type', value: car.plugtype },
        { label: 'Rapid Charge', value: car.rapidcharge },
        { label: 'Efficiency', value: formatValue(car.efficiency_whkm, ' Wh/km') },
        { label: 'Fast Charge Speed', value: formatValue(car.fastcharge_kmh, ' km/h') },
        { label: 'Date Added', value: car.date ? new Date(car.date).toLocaleDateString() : 'Not specified' },
    ];

    return (
        <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
            {/* Header with Back Button */}
            <Box sx={{ mb: 3 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    sx={{ mb: 2 }}
                    variant="outlined"
                >
                    Back to DataGrid
                </Button>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                        <ElectricCarIcon fontSize="large" />
                    </Avatar>
                    <Box>
                        <Typography variant="h4" component="h1">
                            {car.brand} {car.model}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            Electric Vehicle Details
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Key Specifications Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {keySpecs.map((spec, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent sx={{ textAlign: 'center' }}>
                                <Box sx={{ mb: 2 }}>
                                    {spec.icon}
                                </Box>
                                <Typography variant="h6" component="div" color={`${spec.color}.main`}>
                                    {spec.value}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {spec.label}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Detailed Information */}
            <Grid container spacing={3}>
                {/* Vehicle Information */}
                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <ElectricCarIcon sx={{ mr: 1 }} color="primary" />
                                <Typography variant="h6">
                                    Vehicle Information
                                </Typography>
                            </Box>
                            <Divider sx={{ mb: 2 }} />

                            <TableContainer>
                                <Table size="small">
                                    <TableBody>
                                        {detailSpecs.slice(0, 6).map((spec, index) => (
                                            <TableRow key={index}>
                                                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium', width: '40%' }}>
                                                    {spec.label}
                                                </TableCell>
                                                <TableCell>
                                                    {spec.label === 'Rapid Charge' ? (
                                                        <Chip
                                                            label={spec.value || 'No'}
                                                            color={spec.value === 'Yes' ? 'success' : 'default'}
                                                            size="small"
                                                        />
                                                    ) : (
                                                        spec.value || 'Not specified'
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Technical Specifications */}
                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <SettingsIcon sx={{ mr: 1 }} color="primary" />
                                <Typography variant="h6">
                                    Technical Specifications
                                </Typography>
                            </Box>
                            <Divider sx={{ mb: 2 }} />

                            <TableContainer>
                                <Table size="small">
                                    <TableBody>
                                        {detailSpecs.slice(6).map((spec, index) => (
                                            <TableRow key={index}>
                                                <TableCell component="th" scope="row" sx={{ fontWeight: 'medium', width: '40%' }}>
                                                    {spec.label}
                                                </TableCell>
                                                <TableCell>
                                                    {spec.label === 'Date Added' ? (
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <DateIcon fontSize="small" color="action" />
                                                            {spec.value}
                                                        </Box>
                                                    ) : (
                                                        spec.value || 'Not specified'
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Performance Summary */}
            {(car.range_km || car.efficiency_whkm || car.accelsec) && (
                <Card sx={{ mt: 3 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Performance Summary
                        </Typography>
                        <Divider sx={{ mb: 2 }} />

                        <Grid container spacing={2}>
                            {car.range_km && (
                                <Grid item xs={12} sm={4}>
                                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
                                        <Typography variant="h4" color="success.contrastText">
                                            {car.range_km}
                                        </Typography>
                                        <Typography variant="body2" color="success.contrastText">
                                            Kilometers Range
                                        </Typography>
                                    </Box>
                                </Grid>
                            )}

                            {car.efficiency_whkm && (
                                <Grid item xs={12} sm={4}>
                                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.light', borderRadius: 1 }}>
                                        <Typography variant="h4" color="primary.contrastText">
                                            {car.efficiency_whkm}
                                        </Typography>
                                        <Typography variant="body2" color="primary.contrastText">
                                            Wh/km Efficiency
                                        </Typography>
                                    </Box>
                                </Grid>
                            )}

                            {car.accelsec && (
                                <Grid item xs={12} sm={4}>
                                    <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.light', borderRadius: 1 }}>
                                        <Typography variant="h4" color="warning.contrastText">
                                            {car.accelsec}s
                                        </Typography>
                                        <Typography variant="body2" color="warning.contrastText">
                                            0-100 km/h
                                        </Typography>
                                    </Box>
                                </Grid>
                            )}
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {/* Action Buttons */}
            <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button
                    variant="contained"
                    onClick={handleBack}
                    size="large"
                >
                    Back to DataGrid
                </Button>
            </Box>
        </Box>
    );
};

export default CarDetails;
