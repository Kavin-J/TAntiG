import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { requisitionService } from '../../services/requisitionService';
import type { Requisition } from '../../types';
import {
    Box, Typography, Card, CardContent, Chip,
    Button, CircularProgress, Grid, Paper, Stack,
    Container
} from '@mui/material';
import {
    AccessTime as ClockIcon,
    CheckCircle as CheckCircleIcon,
    Person as PersonIcon,
    ChevronRight as ChevronRightIcon
} from '@mui/icons-material';

export default function ApproverDashboard() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const data = await requisitionService.getAllRequisitions();
                // Filter for PENDING requests for the main dashboard
                setRequests(data.filter(r => r.status === 'PENDING'));
            } catch (error) {
                console.error("Failed to fetch requests", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">Approver Dashboard</Typography>
                    <Typography variant="body1" color="text.secondary">Review and manage incoming requisitions.</Typography>
                </Box>
                <Chip
                    label={`${requests.length} Pending Requests`}
                    color="primary"
                    variant="outlined"
                    sx={{ fontWeight: 'bold' }}
                />
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : requests.length === 0 ? (
                <Paper sx={{ py: 8, textAlign: 'center' }} elevation={0} variant="outlined">
                    <CheckCircleIcon sx={{ fontSize: 64, color: 'success.light', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>All caught up!</Typography>
                    <Typography variant="body2" color="text.secondary">No pending requisitions to review.</Typography>
                </Paper>
            ) : (
                <Grid container spacing={2}>
                    {requests.map((req) => (
                        <Grid size={{ xs: 12 }} key={req.id}>
                            <Card variant="outlined" sx={{ '&:hover': { boxShadow: 2, borderColor: 'primary.light' }, transition: 'all 0.2s' }}>
                                <CardContent sx={{ pb: 2, '&:last-child': { pb: 2 } }}>
                                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 2 }}>
                                        <Box sx={{ flex: 1 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 1, fontSize: '0.875rem' }}>
                                                <Box component="span" sx={{ fontFamily: 'monospace', bgcolor: 'grey.100', px: 1, borderRadius: 1 }}>
                                                    #{req.id}
                                                </Box>
                                                <span>•</span>
                                                <span>{new Date(req.requestDate).toLocaleDateString()}</span>
                                            </Box>
                                            <Typography variant="h6" fontWeight="600" gutterBottom>
                                                {req.items.length} items requested
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 1 }}>
                                                <PersonIcon fontSize="small" sx={{ mr: 1 }} />
                                                <Typography variant="body2">{req.requesterName}</Typography>
                                            </Box>
                                            {req.reason && (
                                                <Typography variant="body2" color="text.secondary" fontStyle="italic" noWrap sx={{ maxWidth: 500 }}>
                                                    "{req.reason}"
                                                </Typography>
                                            )}
                                        </Box>

                                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', sm: 'flex-end' }, justifyContent: 'center', gap: 2 }}>
                                            <Chip
                                                icon={<ClockIcon />}
                                                label="PENDING ACTION"
                                                color="warning"
                                                size="small"
                                                sx={{ fontWeight: 600 }}
                                            />
                                            <Button
                                                onClick={() => navigate(`/approver/request/${req.id}`)}
                                                endIcon={<ChevronRightIcon />}
                                                sx={{ fontWeight: 600 }}
                                            >
                                                Review Request
                                            </Button>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
}
