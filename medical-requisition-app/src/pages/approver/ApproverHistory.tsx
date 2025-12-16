import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { requisitionService } from '../../services/requisitionService';
import type { Requisition } from '../../types';
import {
    Box, Typography, Paper, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow,
    Chip, CircularProgress, IconButton, Tooltip
} from '@mui/material';
import {
    AccessTime as ClockIcon,
    CheckCircle as CheckCircleIcon,
    Cancel as XCircleIcon,
    Description as FileIcon,
    Person as PersonIcon,
    ChevronRight as ChevronRightIcon
} from '@mui/icons-material';

export default function ApproverHistory() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            setLoading(true);
            try {
                const data = await requisitionService.getAllRequisitions();
                setRequests(data);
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
        <Box sx={{ mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">Requisition History</Typography>
                <Typography variant="body1" color="text.secondary">View all requisition logs and decisions.</Typography>
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : requests.length === 0 ? (
                <Paper sx={{ py: 8, textAlign: 'center' }} elevation={0} variant="outlined">
                    <FileIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">No history found</Typography>
                </Paper>
            ) : (
                <TableContainer component={Paper} elevation={0} variant="outlined" sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }} aria-label="requisition history table">
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Requester</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Items</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {requests.map((req) => (
                                <TableRow
                                    key={req.id}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'grey.50' } }}
                                >
                                    <TableCell component="th" scope="row">
                                        <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                                            {req.id}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <PersonIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                                            {req.requesterName}
                                        </Box>
                                    </TableCell>
                                    <TableCell>{new Date(req.requestDate).toLocaleDateString()}</TableCell>
                                    <TableCell>{req.items.length} items</TableCell>
                                    <TableCell>
                                        <Chip
                                            {...getStatusChipProps(req.status)}
                                            size="small"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="View Details">
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => navigate(`/approver/request/${req.id}`)}
                                            >
                                                <ChevronRightIcon />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
}
