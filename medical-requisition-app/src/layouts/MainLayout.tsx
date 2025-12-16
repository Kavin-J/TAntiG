import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../features/auth/authSlice';
import {
    AppBar, Toolbar, Button, IconButton,
    Typography, Box, Container,
    Menu, MenuItem, Drawer, List, ListItem,
    ListItemButton, ListItemIcon, ListItemText
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
    Menu as MenuIcon, Logout as LogoutIcon,
    Dashboard as DashboardIcon,
    Description as DescriptionIcon,
    MedicalServices as EquipmentIcon,
    People as PeopleIcon,
    AccountCircle as UserIcon
} from '@mui/icons-material';
import { useState } from 'react';

export default function MainLayout() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const { user } = useAppSelector((state) => state.auth);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleClose();
        dispatch(logout());
        navigate('/login');
    };

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const getNavItems = () => {
        if (!user) return [];
        switch (user.role) {
            case 'STAFF':
                return [
                    { label: 'Dashboard', path: '/staff', icon: DashboardIcon },
                    { label: 'My History', path: '/staff/history', icon: DescriptionIcon },
                ];
            case 'APPROVER':
                return [
                    { label: 'Dashboard', path: '/approver', icon: DashboardIcon },
                    { label: 'Equipment', path: '/approver/equipment', icon: EquipmentIcon },
                    { label: 'Users', path: '/approver/users', icon: PeopleIcon },
                    { label: 'History', path: '/approver/history', icon: DescriptionIcon },
                ];
            case 'ADMIN':
                return [
                    { label: 'Dashboard', path: '/admin', icon: DashboardIcon },
                    { label: 'Equipment', path: '/admin/equipment', icon: EquipmentIcon },
                    { label: 'Users', path: '/admin/users', icon: PeopleIcon },
                ];
            default:
                return [];
        }
    };

    const navItems = getNavItems();

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ my: 2, color: 'primary.main', fontWeight: 'bold' }}>
                MedReq
            </Typography>
            <List>
                {navItems.map((item) => (
                    <ListItem key={item.path} disablePadding>
                        <ListItemButton
                            onClick={() => navigate(item.path)}
                            selected={location.pathname === item.path}
                            sx={{
                                '&.Mui-selected': {
                                    backgroundColor: 'primary.light',
                                    color: 'primary.contrastText',
                                    '&:hover': {
                                        backgroundColor: 'primary.main',
                                    },
                                    '& .MuiListItemIcon-root': {
                                        color: 'inherit',
                                    }
                                }
                            }}
                        >
                            <ListItemIcon sx={{ color: location.pathname === item.path ? 'inherit' : 'primary.main' }}>
                                <item.icon />
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
            <AppBar position="sticky" elevation={1}>
                <Toolbar>
                    {isMobile && (
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                            onClick={handleDrawerToggle}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}

                    <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                        <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', p: 0.5, borderRadius: 1, mr: 1, display: 'flex' }}>
                            <EquipmentIcon />
                        </Box>
                        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                            MedReq
                        </Typography>

                        {!isMobile && (
                            <Box sx={{ ml: 4, display: 'flex', gap: 1 }}>
                                {navItems.map((item) => (
                                    <Button
                                        key={item.path}
                                        color="inherit"
                                        startIcon={<item.icon />}
                                        onClick={() => navigate(item.path)}
                                        sx={{
                                            opacity: location.pathname === item.path ? 1 : 0.8,
                                            bgcolor: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'transparent',
                                            '&:hover': { opacity: 1, bgcolor: 'rgba(255,255,255,0.2)' }
                                        }}
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </Box>
                        )}
                    </Box>

                    <div>
                        <Button
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleMenu}
                            color="inherit"
                            startIcon={<UserIcon />}
                            sx={{ textTransform: 'none' }}
                        >
                            <Box sx={{ textAlign: 'left', display: { xs: 'none', sm: 'block' }, mr: 1 }}>
                                <Typography variant="body2" sx={{ lineHeight: 1, fontWeight: 600 }}>
                                    {user?.fullName}
                                </Typography>
                                <Typography variant="caption" sx={{ lineHeight: 1, opacity: 0.8 }}>
                                    {user?.role}
                                </Typography>
                            </Box>
                        </Button>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorEl}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                        >
                            <MenuItem onClick={handleLogout}>
                                <ListItemIcon>
                                    <LogoutIcon fontSize="small" />
                                </ListItemIcon>
                                Logout
                            </MenuItem>
                        </Menu>
                    </div>
                </Toolbar>
            </AppBar>

            <nav>
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
                    }}
                >
                    {drawer}
                </Drawer>
            </nav>

            <Container component="main" maxWidth="xl" sx={{ flexGrow: 1, py: 4 }}>
                <Outlet />
            </Container>
        </Box>
    );
}
