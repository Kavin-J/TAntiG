import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { equipmentService } from '../../services/equipmentService';
import type { Equipment } from '../../types';
import {
    Box, Typography, Button, TextField, InputAdornment,
    Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, Paper, IconButton, Chip, Avatar, Dialog,
    DialogTitle, DialogContent, DialogActions, Grid,
    FormControl, InputLabel, Select, MenuItem, CircularProgress
} from '@mui/material';
import {
    Add as PlusIcon,
    Edit as EditIcon,
    Delete as TrashIcon,
    Search as SearchIcon,
    Close as CloseIcon
} from '@mui/icons-material';

export default function EquipmentManagementPage() {
    const [items, setItems] = useState<Equipment[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Equipment | null>(null);

    // Form handling
    const { register, handleSubmit, reset, setValue } = useForm<Omit<Equipment, 'id'>>();

    const fetchEquipment = async () => {
        try {
            const data = await equipmentService.getAll();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch equipment", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const openModal = (item?: Equipment) => {
        if (item) {
            setEditingItem(item);
            setValue('name', item.name);
            setValue('category', item.category);
            setValue('description', item.description);
            setValue('imageUrl', item.imageUrl);
            setValue('stock', item.stock);
            setValue('unit', item.unit);
            setValue('status', item.status);
        } else {
            setEditingItem(null);
            reset();
            setValue('status', 'AVAILABLE'); // Default
        }
        setIsModalOpen(true);
    };

    const onSubmit = async (data: Omit<Equipment, 'id'>) => {
        try {
            // Convert stock to number if it comes as string from input
            const payload = { ...data, stock: Number(data.stock) };

            if (editingItem) {
                await equipmentService.update(editingItem.id, payload);
            } else {
                await equipmentService.create(payload);
            }
            await fetchEquipment();
            setIsModalOpen(false);
            reset();
        } catch (error) {
            console.error("Failed to save", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            await equipmentService.delete(id);
            await fetchEquipment();
        }
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2, mb: 4 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold">Equipment Management</Typography>
                    <Typography variant="body1" color="text.secondary">Add, edit, or remove medical equipment.</Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<PlusIcon />}
                    onClick={() => openModal()}
                >
                    Add Equipment
                </Button>
            </Box>

            {/* Search */}
            <Paper sx={{ p: 2, mb: 4, borderRadius: 2 }} elevation={0} variant="outlined">
                <TextField
                    fullWidth
                    placeholder="Search equipment..."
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

            {/* Table */}
            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={0} variant="outlined" sx={{ borderRadius: 2 }}>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell>Name/Category</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Stock</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredItems.map((item) => (
                                <TableRow key={item.id} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar
                                                src={item.imageUrl}
                                                alt={item.name}
                                                variant="rounded"
                                                sx={{ mr: 2, bgcolor: 'grey.100' }}
                                            />
                                            <Box>
                                                <Typography variant="body2" fontWeight="600">{item.name}</Typography>
                                                <Typography variant="caption" color="text.secondary">{item.category}</Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={item.status.replace('_', ' ')}
                                            size="small"
                                            color={item.status === 'AVAILABLE' ? 'success' : item.status === 'LOW_STOCK' ? 'warning' : 'error'}
                                            variant="outlined" // Using semi-transparent bg effect
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: item.status === 'AVAILABLE' ? 'success.50' : item.status === 'LOW_STOCK' ? 'warning.50' : 'error.50',
                                                border: 'none',
                                                color: item.status === 'AVAILABLE' ? 'success.dark' : item.status === 'LOW_STOCK' ? 'warning.dark' : 'error.dark'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Typography variant="body2">{item.stock} {item.unit}</Typography>
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton size="small" color="primary" onClick={() => openModal(item)}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" color="error" onClick={() => handleDelete(item.id)}>
                                            <TrashIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Modal */}
            <Dialog
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {editingItem ? 'Edit Equipment' : 'Add New Equipment'}
                    <IconButton onClick={() => setIsModalOpen(false)} size="small">
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogContent dividers>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Name"
                                    {...register('name', { required: true })}
                                    size="small"
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Category</InputLabel>
                                    <Select
                                        label="Category"
                                        defaultValue="Diagnostic" // Need to handle default properly with RHF usually, but native select was used before.
                                        {...register('category')}
                                    >
                                        <MenuItem value="Diagnostic">Diagnostic</MenuItem>
                                        <MenuItem value="PPE">PPE</MenuItem>
                                        <MenuItem value="Surgical">Surgical</MenuItem>
                                        <MenuItem value="First Aid">First Aid</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Status</InputLabel>
                                    <Select
                                        label="Status"
                                        defaultValue="AVAILABLE"
                                        {...register('status')}
                                    >
                                        <MenuItem value="AVAILABLE">Available</MenuItem>
                                        <MenuItem value="LOW_STOCK">Low Stock</MenuItem>
                                        <MenuItem value="OUT_OF_STOCK">Out of Stock</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Stock"
                                    type="number"
                                    {...register('stock', { required: true })}
                                    size="small"
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <TextField
                                    fullWidth
                                    label="Unit"
                                    {...register('unit', { required: true })}
                                    size="small"
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Image URL"
                                    placeholder="https://..."
                                    {...register('imageUrl')}
                                    size="small"
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    label="Description"
                                    multiline
                                    rows={3}
                                    {...register('description')}
                                    size="small"
                                />
                            </Grid>
                        </Grid>
                    </DialogContent>
                    <DialogActions sx={{ p: 2 }}>
                        <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" color="primary">Save Changes</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
}
