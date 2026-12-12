import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' lets the built site load correctly from a GitHub Pages sub-path.
export default defineConfig({ plugins: [react(), tailwindcss()], base: './' });
