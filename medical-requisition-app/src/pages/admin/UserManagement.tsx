import { useEffect, useState } from 'react';
import { authService } from '../../features/auth/authService';
import type { User } from '../../features/auth/types';
import {
    Box, Typography, TextField, InputAdornment,
    Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, Paper, Avatar, Chip, CircularProgress,
    Button
} from '@mui/material';
import {
    Search as SearchIcon,
    Person as UserIcon,
    Security as ShieldIcon
} from '@mui/icons-material';

import { useAppSelector } from '../../store/hooks'; // Import hook

export default function UserManagementPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Get current user to determine permissions
    const { user: currentUser } = useAppSelector((state) => state.auth);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await authService.getAllUsers();
                setUsers(data);
            } catch (error) {
                console.error("Failed to fetch users", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user => {
        // Search filter
        const matchesSearch = user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.username.toLowerCase().includes(searchQuery.toLowerCase());

        // Role visibility filter
        // Admin sees everyone
        if (currentUser?.role === 'ADMIN') return matchesSearch;

        // Approver sees Staff and other Approvers, but NOT Admins
        if (currentUser?.role === 'APPROVER') {
            return matchesSearch && user.role !== 'ADMIN';
        }

        return matchesSearch;
    });

    // Helper to check if current user can edit target user
    const canEditUser = (targetUser: User) => {
        if (currentUser?.role === 'ADMIN') return true;
        if (currentUser?.role === 'APPROVER') {
            // Approver can only edit STAFF
            return targetUser.role === 'STAFF';
        }
        return false;
    };

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">User Management</Typography>
                <Typography variant="body1" color="text.secondary">View and manage system users and roles.</Typography>
            </Box>

            {/* Search */}
            <Paper sx={{ p: 2, mb: 4, borderRadius: 2 }} elevation={0} variant="outlined">
                <TextField
                    fullWidth
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                    size="small"
                />
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={0} variant="outlined" sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell>User</TableCell>
                                <TableCell>Role</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredUsers.map((user) => (
                                <TableRow key={user.id} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar
                                                src={user.avatarUrl}
                                                sx={{ mr: 2, bgcolor: 'grey.100', color: 'text.secondary' }}
                                            >
                                                <UserIcon />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="body2" fontWeight="600">{user.fullName}</Typography>
                                                <Typography variant="caption" color="text.secondary">@{user.username}</Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            icon={<ShieldIcon fontSize="small" />}
                                            label={user.role}
                                            size="small"
                                            variant="outlined"
                                            color={user.role === 'ADMIN' ? 'secondary' : user.role === 'APPROVER' ? 'primary' : 'default'}
                                            sx={{ fontWeight: 600 }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label="Active"
                                            size="small"
                                            color="success"
                                            variant="outlined" // soft
                                            sx={{ bgcolor: 'success.50', color: 'success.dark', border: 'none', fontWeight: 600 }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Button
                                            size="small"
                                            disabled={!canEditUser(user)}
                                            sx={{ color: !canEditUser(user) ? 'text.disabled' : 'primary.main' }}
                                        >
                                            Edit
                                        </Button>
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
