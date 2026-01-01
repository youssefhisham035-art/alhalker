/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable class-based dark mode
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#10b981', // Emerald 500 equivalent
                    500: '#10b981',
                    600: '#059669',
                },
                dark: {
                    bg: '#0f172a',    // Slate 900
                    card: '#1e293b',  // Slate 800
                    input: '#334155', // Slate 700
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'], // We might add a google font link later
            }
        },
    },
    plugins: [],
}
