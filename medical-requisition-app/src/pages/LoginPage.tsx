import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login, clearError } from '../features/auth/authSlice';
import {
    Paper, Typography, TextField, Button,
    Alert, Box, Divider, CircularProgress,
    Stack, Chip
} from '@mui/material';
import {
    Person as UserIcon,
    AdminPanelSettings as AdminIcon,
    VerifiedUser as ApproverIcon
} from '@mui/icons-material';

interface LoginFormInputs {
    username: string;
}

export default function LoginPage() {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginFormInputs>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isLoading, error, isAuthenticated, user } = useAppSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated && user) {
            if (user.role === 'ADMIN') navigate('/admin');
            else if (user.role === 'APPROVER') navigate('/approver');
            else navigate('/staff');
        }
    }, [isAuthenticated, user, navigate]);

    const onSubmit = (data: LoginFormInputs) => {
        dispatch(login(data.username));
    };

    const handleMockLogin = (username: string) => {
        setValue('username', username);
        dispatch(login(username));
    }

    return (
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h5" fontWeight="600" align="center" gutterBottom>
                Sign In
            </Typography>

            {error && (
                <Alert severity="error" onClose={() => dispatch(clearError())} sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1 }}>
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="username"
                    label="Username"
                    autoComplete="username"
                    autoFocus
                    disabled={isLoading}
                    {...register('username', { required: 'Username is required' })}
                    error={!!errors.username}
                    helperText={errors.username?.message}
                />

                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={isLoading}
                    sx={{ mt: 3, mb: 2, height: 48 }}
                >
                    {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
                </Button>
            </Box>

            <Box sx={{ mt: 4 }}>
                <Divider>
                    <Typography variant="caption" color="text.secondary">
                        OR USE MOCK CREDENTIALS
                    </Typography>
                </Divider>

                <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 3 }}>
                    <Chip
                        icon={<UserIcon />}
                        label="Staff"
                        onClick={() => handleMockLogin('staff')}
                        color="primary"
                        variant="outlined"
                        clickable
                    />
                    <Chip
                        icon={<ApproverIcon />}
                        label="Approver"
                        onClick={() => handleMockLogin('approver')}
                        color="warning"
                        variant="outlined"
                        clickable
                    />
                    <Chip
                        icon={<AdminIcon />}
                        label="Admin"
                        onClick={() => handleMockLogin('admin')}
                        color="secondary"
                        variant="outlined"
                        clickable
                    />
                </Stack>
            </Box>
        </Paper>
    );
}
