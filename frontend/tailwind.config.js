/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f172a',
                foreground: '#f8fafc',
                primary: {
                    DEFAULT: '#3b82f6',
                    foreground: '#ffffff',
                },
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
            },
            boxShadow: {
                '3d-light': '0 10px 30px -10px rgba(0, 0, 0, 0.3)',
                '3d-heavy': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
            }
        },
    },
    plugins: [],
}
