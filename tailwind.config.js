/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            colors: {
                kaayoo: {
                    accent: '#10B981', // Emerald 500
                    accentHover: '#059669',
                    dark: '#FFFFFF',
                    card: '#F8FAFC',
                    text: '#0F172A',
                    muted: '#64748B'
                }
            },
            backgroundImage: {
                'hero-glow': 'conic-gradient(from 90deg at 50% 50%, #FFFFFF 0%, #F0FDF4 50%, #DCFCE7 100%)',
            }
        },
    },
    plugins: [],
}
