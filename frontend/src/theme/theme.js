import { createTheme } from '@mui/material/styles';

// BMW Brand Theme
const theme = createTheme({
    palette: {
        primary: {
            main: '#0066CC', // BMW Blue
            dark: '#004C99',
            light: '#E6F2FF',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#262626', // BMW Black
            light: '#F5F5F5',
            contrastText: '#FFFFFF',
        },
        background: {
            default: '#F5F5F5',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#262626',
            secondary: '#666666',
        },
        success: {
            main: '#4CAF50',
        },
        warning: {
            main: '#FF9800',
        },
        error: {
            main: '#F44336',
        },
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
        h1: {
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#262626',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 600,
            color: '#262626',
        },
        h3: {
            fontSize: '1.5rem',
            fontWeight: 600,
            color: '#262626',
        },
        h4: {
            fontSize: '1.25rem',
            fontWeight: 600,
            color: '#262626',
        },
        h5: {
            fontSize: '1.125rem',
            fontWeight: 500,
            color: '#262626',
        },
        h6: {
            fontSize: '1rem',
            fontWeight: 500,
            color: '#262626',
        },
        button: {
            textTransform: 'none',
            fontWeight: 500,
        },
    },
    components: {
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#0066CC',
                    boxShadow: '0 2px 8px rgba(0, 102, 204, 0.2)',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontWeight: 500,
                    padding: '10px 24px',
                },
                contained: {
                    boxShadow: '0 2px 8px rgba(0, 102, 204, 0.3)',
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(0, 102, 204, 0.4)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    '&:hover': {
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#0066CC',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#0066CC',
                            borderWidth: 2,
                        },
                    },
                },
            },
        },
        MuiSelect: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    borderRadius: 12,
                },
            },
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    backgroundColor: '#0066CC',
                    '& .MuiTableCell-head': {
                        color: '#FFFFFF',
                        fontWeight: 600,
                    },
                },
            },
        },
    },
    shape: {
        borderRadius: 8,
    },
});

export default theme;
