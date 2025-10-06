/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'sweet-pink': '#FFB6C1',
                'sweet-pink-dark': '#FF91A4',
                'off-white': '#FEFEFE',
            },
        },
    },
    plugins: [],
}


