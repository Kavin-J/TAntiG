import type { Equipment } from '../../../types';
import {
    Card, CardMedia, CardContent,
    Typography, Button, Chip, Box, Stack
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface EquipmentCardProps {
    equipment: Equipment;
    onAdd: (equipment: Equipment) => void;
}

export default function EquipmentCard({ equipment, onAdd }: EquipmentCardProps) {
    const isOutOfStock = equipment.status === 'OUT_OF_STOCK';
    const isLowStock = equipment.status === 'LOW_STOCK';

    const getStatusChipProps = () => {
        if (isOutOfStock) return { label: 'Out of Stock', color: 'error' as const };
        if (isLowStock) return { label: 'Low Stock', color: 'warning' as const };
        return { label: 'Available', color: 'success' as const };
    };

    const chipProps = getStatusChipProps();

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <Box sx={{ position: 'relative' }}>
                <CardMedia
                    component="img"
                    height="192" // h-48 equivalent
                    image={equipment.imageUrl}
                    alt={equipment.name}
                    sx={{ bgcolor: 'grey.100' }}
                />
                <Chip
                    {...chipProps}
                    size="small"
                    variant="filled"
                    sx={{ position: 'absolute', top: 8, right: 8, fontWeight: 600 }}
                />
            </Box>

            <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 500 }}>
                    {equipment.category}
                </Typography>
                <Typography variant="h6" component="div" noWrap title={equipment.name} gutterBottom>
                    {equipment.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{
                    display: '-webkit-box',
                    overflow: 'hidden',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: 2,
                }}>
                    {equipment.description}
                </Typography>
            </CardContent>

            <Box sx={{ px: 2, pb: 2, mt: 'auto' }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 1, borderTop: 1, borderColor: 'divider' }}>
                    <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                            Stock
                        </Typography>
                        <Typography variant="subtitle2" color={isOutOfStock ? 'error.main' : 'text.primary'} fontWeight="600">
                            {equipment.stock} <Typography component="span" variant="caption" color="text.secondary">{equipment.unit}</Typography>
                        </Typography>
                    </Box>
                    <Button
                        variant={isOutOfStock ? "outlined" : "contained"}
                        color="primary"
                        size="medium"
                        disabled={isOutOfStock}
                        onClick={() => onAdd(equipment)}
                        sx={{ minWidth: 'auto', p: 1 }}
                    >
                        <AddIcon />
                    </Button>
                </Stack>
            </Box>
        </Card>
    );
}
