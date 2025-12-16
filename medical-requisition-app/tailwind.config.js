/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#ecfeff',
                    100: '#cffafe',
                    200: '#a5f3fc',
                    300: '#67e8f9',
                    400: '#22d3ee', // Cyan-400 as requested
                    500: '#06b6d4',
                    600: '#0891b2',
                    700: '#0e7490',
                    800: '#155e75',
                    900: '#164e63',
                },
                success: {
                    500: '#10b981', // Emerald
                },
                error: {
                    500: '#ef4444', // Red
                },
                warning: {
                    500: '#f59e0b', // Amber
                },
                slate: {
                    DEFAULT: '#64748b'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // We will adding google font later
            }
        },
    },
    plugins: [],
}
