import { useEffect, useState } from 'react';
import { equipmentService } from '../../services/equipmentService';
import type { Equipment } from '../../types';
import EquipmentCard from '../../features/staff/components/EquipmentCard';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addToCart } from '../../features/requisition/cartSlice';
import {
    Grid, Typography, TextField, MenuItem,
    Select, FormControl, InputLabel, Button,
    Badge, Box, CircularProgress, InputAdornment, Paper
} from '@mui/material';
import {
    Search as SearchIcon,
    FilterList as FilterIcon,
    ShoppingCart as CartIcon,
    SentimentDissatisfied as EmptyIcon
} from '@mui/icons-material';

export default function StaffDashboard() {
    const [items, setItems] = useState<Equipment[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(state => state.cart.items);
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const fetchEquipment = async () => {
            setLoading(true);
            try {
                const data = await equipmentService.getAll();
                setItems(data);
            } catch (error) {
                console.error("Failed to fetch equipment", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEquipment();
    }, []);

    const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

    const filteredItems = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleAddToCart = (item: Equipment) => {
        dispatch(addToCart(item));
    };

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2, mb: 4 }}>
                <Box>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>Equipment Catalog</Typography>
                    <Typography variant="body1" color="text.secondary">Browse and request medical supplies.</Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Badge badgeContent={cartCount} color="error"><CartIcon /></Badge>}
                    onClick={() => navigate('/staff/requisition')}
                    sx={{ bgcolor: 'white', color: 'text.primary', '&:hover': { bgcolor: 'grey.100' } }}
                >
                    My Request
                </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 4, borderRadius: 2 }} elevation={0} variant="outlined">
                <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, sm: 8 }}>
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
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel id="category-select-label">Category</InputLabel>
                            <Select
                                labelId="category-select-label"
                                value={selectedCategory}
                                label="Category"
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                startAdornment={
                                    <InputAdornment position="start">
                                        <FilterIcon fontSize="small" />
                                    </InputAdornment>
                                }
                            >
                                {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : filteredItems.length > 0 ? (
                <Grid container spacing={3}>
                    {filteredItems.map(item => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4, xl: 3 }} key={item.id}>
                            <EquipmentCard equipment={item} onAdd={handleAddToCart} />
                        </Grid>
                    ))}
                </Grid>
            ) : (
                <Paper sx={{ py: 8, textAlign: 'center', bgcolor: 'transparent' }} elevation={0} variant="outlined">
                    <EmptyIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">No equipment found</Typography>
                    <Typography variant="body2" color="text.disabled">Try adjusting your search or filters.</Typography>
                </Paper>
            )}
        </Box>
    );
}
