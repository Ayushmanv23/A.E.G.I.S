/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'military-green': '#4b5320',
                'tactical-black': '#1a1a1a',
                'hud-cyan': '#00f0ff',
                'alert-red': '#ff0000',
            },
            fontFamily: {
                'orbitron': ['Orbitron', 'sans-serif'],
                'rajdhani': ['Rajdhani', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
