import { Box } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import CarDetails from './components/CarDetails';
import DataGrid from './components/DataGrid';
import Header from './components/Header';

function App() {
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<DataGrid />} />
                    <Route path="/car/:id" element={<CarDetails />} />
                </Routes>
            </main>
        </Box>
    );
}

export default App;
