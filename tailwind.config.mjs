/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,mjs,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: "#ee122c",
				secondary: "#0fbddf",
				tertiary: "#222",
				fourth: "#ff3a2d",
				five: "#333",
				six: "#777",
				seven:"#F80000"
			},
			fontSize: {
				xxs: '0.5rem'
			},
			spacing: {
				120: '30rem'
			},
			width: {
				88: '22rem',
				68: '17rem',
			},
		},
	},
	plugins: [],
}
