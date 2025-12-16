import { useEffect, useState } from 'react';
import { requisitionService } from '../../services/requisitionService';
import type { Requisition } from '../../types';
import {
    Box, Typography, Card, CardContent, Chip,
    CircularProgress, Alert, Stack,
    Paper
} from '@mui/material';
import {
    AccessTime as ClockIcon,
    CheckCircle as CheckCircleIcon,
    Cancel as XCircleIcon,
    Event as CalendarIcon,
    Description as FileIcon
} from '@mui/icons-material';

export default function RequisitionHistoryPage() {
    const [requisitions, setRequisitions] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            setLoading(true);
            try {
                const data = await requisitionService.getMyRequisitions();
                setRequisitions(data);
            } catch (error) {
                console.error("Failed to fetch history", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    const getStatusChipProps = (status: string) => {
        switch (status) {
            case 'APPROVED': return { label: 'Approved', color: 'success' as const, icon: <CheckCircleIcon /> };
            case 'REJECTED': return { label: 'Rejected', color: 'error' as const, icon: <XCircleIcon /> };
            default: return { label: 'Pending', color: 'warning' as const, icon: <ClockIcon /> };
        }
    };

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', pb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">My Requisition History</Typography>
                <Typography variant="body1" color="text.secondary">Track the status of your equipment requests.</Typography>
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : requisitions.length === 0 ? (
                <Paper sx={{ py: 8, textAlign: 'center' }} elevation={0} variant="outlined">
                    <FileIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">No history found</Typography>
                    <Typography variant="body2" color="text.disabled">You haven't made any requests yet.</Typography>
                </Paper>
            ) : (
                <Stack spacing={3}>
                    {requisitions.map((req) => (
                        <Card key={req.id} variant="outlined" sx={{ borderRadius: 2 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2, mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Typography variant="caption" sx={{ fontFamily: 'monospace', bgcolor: 'grey.100', px: 1, py: 0.5, borderRadius: 1 }}>
                                            #{req.id}
                                        </Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                                            <CalendarIcon fontSize="small" sx={{ mr: 0.5 }} />
                                            <Typography variant="body2">
                                                {new Date(req.requestDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Chip
                                        {...getStatusChipProps(req.status)}
                                        variant="outlined"
                                        size="small"
                                    />
                                </Box>

                                <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50', mb: 2 }}>
                                    <Typography variant="subtitle2" gutterBottom>Items Requested:</Typography>
                                    <Stack spacing={1}>
                                        {req.items.map((item, idx) => (
                                            <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                                <Typography variant="body2">{item.equipmentName}</Typography>
                                                <Typography variant="body2" fontWeight="600">x{item.quantity}</Typography>
                                            </Box>
                                        ))}
                                    </Stack>
                                </Paper>

                                {req.reason && (
                                    <Typography variant="body2" color="text.secondary" fontStyle="italic" sx={{ mb: 2 }}>
                                        "{req.reason}"
                                    </Typography>
                                )}

                                {req.rejectionReason && req.status === 'REJECTED' && (
                                    <Alert severity="error" icon={<XCircleIcon fontSize="inherit" />}>
                                        <Typography variant="subtitle2" component="span" fontWeight="bold">Reason for rejection: </Typography>
                                        {req.rejectionReason}
                                    </Alert>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </Stack>
            )}
        </Box>
    );
}
