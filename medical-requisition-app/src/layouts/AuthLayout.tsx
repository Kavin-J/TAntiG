import { Outlet } from 'react-router-dom';
import { Box, Container, Typography } from '@mui/material';

export default function AuthLayout() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: 'background.default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2
            }}
        >
            <Container maxWidth="xs">
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" component="h1" fontWeight="bold" color="text.primary" gutterBottom>
                        MedReq System
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Hospital Equipment Requisition
                    </Typography>
                </Box>
                <Outlet />
            </Container>
        </Box>
    );
}
