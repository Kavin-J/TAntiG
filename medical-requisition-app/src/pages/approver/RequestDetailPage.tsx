import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { requisitionService } from '../../services/requisitionService';
import type { Requisition } from '../../types';
import {
    Box, Typography, Paper, Grid, Button,
    TextField, CircularProgress, Chip,
    Table, TableHead, TableBody, TableRow, TableCell,
    TableContainer, Alert, Stack, Divider, IconButton
} from '@mui/material';
import {
    ArrowBack as ArrowBackIcon,
    Person as PersonIcon,
    CalendarToday as CalendarIcon,
    CheckCircle as CheckCircleIcon,
    Cancel as XCircleIcon,
    Error as AlertIcon
} from '@mui/icons-material';

export default function RequestDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [request, setRequest] = useState<Requisition | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [showRejectInput, setShowRejectInput] = useState(false);

    useEffect(() => {
        const fetchRequest = async () => {
            if (!id) return;
            try {
                const data = await requisitionService.getById(id);
                setRequest(data || null);
            } catch (error) {
                console.error("Failed to fetch request", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRequest();
    }, [id]);

    const handleAction = async (status: 'APPROVED' | 'REJECTED') => {
        if (!request || processing) return;

        if (status === 'REJECTED' && !rejectReason && !showRejectInput) {
            setShowRejectInput(true);
            return;
        }

        if (status === 'REJECTED' && !rejectReason) return; // Validation

        setProcessing(true);
        try {
            await requisitionService.updateStatus(request.id, status, rejectReason);
            navigate('/approver');
        } catch (error) {
            console.error("Failed to update status", error);
            setProcessing(false);
        }
    };

    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>;
    if (!request) return <Box sx={{ textAlign: 'center', py: 8 }}><Typography>Request not found</Typography></Box>;

    const getStatusChipProps = () => {
        switch (request.status) {
            case 'APPROVED': return { label: 'Approved', color: 'success' as const };
            case 'REJECTED': return { label: 'Rejected', color: 'error' as const };
            default: return { label: 'Pending', color: 'warning' as const };
        }
    };

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', pb: 4 }}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/approver')}
                sx={{ mb: 3, color: 'text.secondary' }}
            >
                Back to Dashboard
            </Button>

            <Paper sx={{ p: 4, mb: 4, borderRadius: 2 }} elevation={0} variant="outlined">
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                            <Typography variant="h5" fontWeight="bold">Request #{request.id}</Typography>
                            <Chip {...getStatusChipProps()} variant="filled" size="small" />
                        </Box>
                        <Box sx={{ display: 'flex', gap: 3, color: 'text.secondary' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PersonIcon fontSize="small" />
                                <Typography variant="body2">{request.requesterName}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <CalendarIcon fontSize="small" />
                                <Typography variant="body2">{new Date(request.requestDate).toLocaleString()}</Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                <Paper sx={{ p: 2, bgcolor: 'grey.50', mb: 4 }} variant="outlined">
                    <Typography variant="overline" color="text.secondary" fontWeight="600">Reason for Request</Typography>
                    <Typography variant="body1" fontStyle="italic">"{request.reason}"</Typography>
                </Paper>

                <Typography variant="h6" fontWeight="600" gutterBottom>Requested Items</Typography>
                <TableContainer component={Paper} variant="outlined" sx={{ mb: 2 }}>
                    <Table size="small">
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell>Item Name</TableCell>
                                <TableCell align="right">Quantity</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {request.items.map((item, idx) => (
                                <TableRow key={idx}>
                                    <TableCell>{item.equipmentName}</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 600 }}>{item.quantity}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Action Card */}
            {request.status === 'PENDING' && (
                <Paper sx={{ p: 3, borderRadius: 2, position: 'sticky', bottom: 24, boxShadow: 3 }} elevation={3}>
                    <Typography variant="h6" gutterBottom>Approval Actions</Typography>

                    {showRejectInput ? (
                        <Box sx={{ animation: 'fadeIn 0.3s ease-in' }}>
                            <Alert severity="error" icon={<AlertIcon />} sx={{ mb: 2 }}>
                                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>Reason for Rejection</Typography>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={2}
                                    value={rejectReason}
                                    onChange={(e) => setRejectReason(e.target.value)}
                                    placeholder="Please explain why this request is being rejected..."
                                    variant="outlined"
                                    size="small"
                                    sx={{ bgcolor: 'white', mt: 1 }}
                                />
                            </Alert>
                            <Stack direction="row" spacing={2}>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    onClick={() => setShowRejectInput(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="error"
                                    onClick={() => handleAction('REJECTED')}
                                    disabled={!rejectReason}
                                >
                                    Confirm Rejection
                                </Button>
                            </Stack>
                        </Box>
                    ) : (
                        <Stack direction="row" spacing={2}>
                            <Button
                                fullWidth
                                variant="outlined"
                                color="error"
                                size="large"
                                startIcon={<XCircleIcon />}
                                onClick={() => handleAction('REJECTED')}
                                sx={{ py: 1.5 }}
                            >
                                Reject
                            </Button>
                            <Button
                                fullWidth
                                variant="contained"
                                color="success"
                                size="large"
                                startIcon={<CheckCircleIcon />}
                                onClick={() => handleAction('APPROVED')}
                                sx={{ py: 1.5, color: 'white' }}
                            >
                                Approve Request
                            </Button>
                        </Stack>
                    )}
                </Paper>
            )}
        </Box>
    );
}
