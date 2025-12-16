import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { removeFromCart, updateQuantity, clearCart } from '../../features/requisition/cartSlice';
import { useNavigate } from 'react-router-dom';
import {
    Box, Typography, Button, IconButton, Paper,
    Grid, TextField, List, ListItem, ListItemAvatar,
    ListItemText, Avatar, Divider, CircularProgress,
    Container
} from '@mui/material';
import {
    Delete as DeleteIcon,
    Add as AddIcon,
    Remove as RemoveIcon,
    ArrowBack as ArrowBackIcon,
    CheckCircle as CheckCircleIcon
} from '@mui/icons-material';
import { useState } from 'react';

const requisitionSchema = z.object({
    reason: z.string().min(5, "Reason is required (min 5 characters)"),
});

type RequisitionFormInputs = z.infer<typeof requisitionSchema>;

export default function RequisitionFormPage() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(state => state.cart.items);
    const { register, handleSubmit, formState: { errors } } = useForm<RequisitionFormInputs>({
        resolver: zodResolver(requisitionSchema),
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onSubmit = async (data: RequisitionFormInputs) => {
        if (cartItems.length === 0) return;

        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Submitting Requisition:", { items: cartItems, reason: data.reason });

        setIsSubmitting(false);
        setIsSuccess(true);

        // Clear cart and redirect after short delay
        setTimeout(() => {
            dispatch(clearCart());
            navigate('/staff'); // Or to history
        }, 2000);
    };

    if (isSuccess) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <Paper sx={{ p: 4, textAlign: 'center', maxWidth: 400, borderRadius: 2 }} elevation={2}>
                    <Box sx={{ color: 'success.main', mb: 2 }}>
                        <CheckCircleIcon sx={{ fontSize: 64 }} />
                    </Box>
                    <Typography variant="h5" fontWeight="bold" gutterBottom>Request Submitted!</Typography>
                    <Typography variant="body1" color="text.secondary">Your requisition has been sent for approval.</Typography>
                </Paper>
            </Box>
        )
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton onClick={() => navigate(-1)} aria-label="back">
                    <ArrowBackIcon />
                </IconButton>
                <Box>
                    <Typography variant="h4" fontWeight="bold">Create Requisition</Typography>
                    <Typography variant="body1" color="text.secondary">Review selected items and submit request.</Typography>
                </Box>
            </Box>

            <Grid container spacing={3}>
                {/* Cart Items List */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper sx={{ overflow: 'hidden', borderRadius: 2 }} elevation={0} variant="outlined">
                        <Box sx={{ p: 2, bgcolor: 'grey.50', borderBottom: 1, borderColor: 'divider' }}>
                            <Typography variant="subtitle1" fontWeight="600">Selected Items ({cartItems.length})</Typography>
                        </Box>

                        {cartItems.length === 0 ? (
                            <Box sx={{ p: 4, textAlign: 'center' }}>
                                <Typography color="text.secondary">No items selected. Go back to catalog to add items.</Typography>
                            </Box>
                        ) : (
                            <List disablePadding>
                                {cartItems.map((item, index) => (
                                    <Box key={item.id}>
                                        <ListItem
                                            secondaryAction={
                                                <IconButton edge="end" aria-label="delete" onClick={() => dispatch(removeFromCart(item.id))} color="error">
                                                    <DeleteIcon />
                                                </IconButton>
                                            }
                                            sx={{ py: 2 }}
                                        >
                                            <ListItemAvatar>
                                                <Avatar variant="rounded" src={item.imageUrl} alt={item.name} sx={{ width: 56, height: 56, mr: 2 }} />
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={<Typography variant="subtitle1" fontWeight="500">{item.name}</Typography>}
                                                secondary={item.category}
                                            />
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                                                >
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography variant="body2" fontWeight="600" sx={{ minWidth: 24, textAlign: 'center' }}>{item.quantity}</Typography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.min(item.stock, item.quantity + 1) }))}
                                                >
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </ListItem>
                                        {index < cartItems.length - 1 && <Divider component="li" />}
                                    </Box>
                                ))}
                            </List>
                        )}
                    </Paper>
                </Grid>

                {/* Submission Form */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, borderRadius: 2, position: 'sticky', top: 24 }} elevation={0} variant="outlined">
                        <Typography variant="h6" gutterBottom>Request Details</Typography>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <TextField
                                fullWidth
                                label="Reason for withdrawal"
                                multiline
                                rows={4}
                                margin="normal"
                                {...register('reason')}
                                error={!!errors.reason}
                                helperText={errors.reason?.message}
                                placeholder="e.g., Monthly ward supply..."
                                disabled={isSubmitting}
                            />

                            <Divider sx={{ my: 2 }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                <Typography color="text.secondary">Total Items:</Typography>
                                <Typography fontWeight="bold">{cartItems.reduce((acc, i) => acc + i.quantity, 0)}</Typography>
                            </Box>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={cartItems.length === 0 || isSubmitting}
                                startIcon={isSubmitting && <CircularProgress size={20} color="inherit" />}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Request'}
                            </Button>
                        </form>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}
