import { useNavigate } from 'react-router-dom';
import {
    Box, Typography, Grid, Card, CardContent,
    Button, Stack, Paper, Avatar
} from '@mui/material';
import {
    Person as PersonIcon,
    Storage as StorageIcon,
    Description as DescriptionIcon,
    Timeline as ActivityIcon,
    MedicalServices as MedicalIcon,
    SupervisorAccount as ManageAccountsIcon
} from '@mui/icons-material';

export default function AdminDashboard() {
    const navigate = useNavigate();

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">Admin Overview</Typography>
                <Typography variant="body1" color="text.secondary">System statistics and management.</Typography>
            </Box>

            <Grid container spacing={3} sx={{ mb: 3 }}>
                {/* Stat Cards */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary" fontWeight="500">Total Users</Typography>
                                <Typography variant="h4" fontWeight="bold">3</Typography>
                            </Box>
                            <Avatar sx={{ bgcolor: 'primary.light', color: 'primary.main', width: 48, height: 48, borderRadius: 2 }} variant="rounded">
                                <PersonIcon />
                            </Avatar>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary" fontWeight="500">Equipment Types</Typography>
                                <Typography variant="h4" fontWeight="bold">6</Typography>
                            </Box>
                            <Avatar sx={{ bgcolor: 'secondary.light', color: 'secondary.main', width: 48, height: 48, borderRadius: 2 }} variant="rounded">
                                <StorageIcon />
                            </Avatar>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card variant="outlined" sx={{ borderRadius: 2 }}>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary" fontWeight="500">Total Requests</Typography>
                                <Typography variant="h4" fontWeight="bold">3</Typography>
                            </Box>
                            <Avatar sx={{ bgcolor: 'warning.light', color: 'warning.main', width: 48, height: 48, borderRadius: 2 }} variant="rounded">
                                <DescriptionIcon />
                            </Avatar>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }} elevation={0} variant="outlined">
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <ActivityIcon sx={{ color: 'primary.main', mr: 1 }} />
                            <Typography variant="h6" fontWeight="600">Quick Actions</Typography>
                        </Box>
                        <Stack spacing={2}>
                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => navigate('/admin/equipment')}
                                startIcon={<MedicalIcon />}
                                sx={{ justifyContent: 'flex-start', py: 1.5, px: 2, borderColor: 'divider', color: 'text.primary', '&:hover': { bgcolor: 'grey.50', borderColor: 'primary.main' } }}
                            >
                                <Box sx={{ textAlign: 'left', flexGrow: 1 }}>
                                    <Typography variant="subtitle2">Manage Equipment</Typography>
                                </Box>
                            </Button>
                            <Button
                                fullWidth
                                variant="outlined"
                                onClick={() => navigate('/admin/users')}
                                startIcon={<ManageAccountsIcon />}
                                sx={{ justifyContent: 'flex-start', py: 1.5, px: 2, borderColor: 'divider', color: 'text.primary', '&:hover': { bgcolor: 'grey.50', borderColor: 'primary.main' } }}
                            >
                                <Box sx={{ textAlign: 'left', flexGrow: 1 }}>
                                    <Typography variant="subtitle2">Manage Users</Typography>
                                </Box>
                            </Button>
                        </Stack>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }} elevation={0} variant="outlined">
                        <Typography variant="h6" fontWeight="600" gutterBottom>System Status</Typography>
                        <Stack spacing={2} sx={{ mt: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" color="text.secondary">System Healthy</Typography>
                                <Typography variant="body2" fontWeight="600" color="success.main">100%</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" color="text.secondary">Database Connection</Typography>
                                <Typography variant="body2" fontWeight="600" color="success.main">Active</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="body2" color="text.secondary">Last Backup</Typography>
                                <Typography variant="body2" fontWeight="600">2 hours ago</Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}
