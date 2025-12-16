import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        // primary: {
        //     main: '#22d3ee', // Cyan-400
        //     light: '#67e8f9', // Cyan-300
        //     dark: '#0891b2',  // Cyan-600
        //     contrastText: '#ffffff',
        // },
        // secondary: {
        //     main: '#0ea5e9', // Sky-500
        // },
        // error: {
        //     main: '#ef4444',
        // },
        // warning: {
        //     main: '#f59e0b',
        // },
        // success: {
        //     main: '#10b981',
        // },
        text: {
            primary: '#0f172a', // Slate-900
            secondary: '#64748b', // Slate-500
        },
        background: {
            default: '#f8fafc', // Slate-50
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: { fontSize: '2rem', fontWeight: 600 },
        h2: { fontSize: '1.5rem', fontWeight: 600 },
        h3: { fontSize: '1.25rem', fontWeight: 600 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    borderRadius: '0.5rem', // Rounded-lg
                    fontWeight: 500,
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '0.75rem', // Rounded-xl
                    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', // Shadow-sm
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '0.5rem',
                    }
                }
            }
        }
    },
});

export default theme;
