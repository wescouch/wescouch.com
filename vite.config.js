import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
    input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        portfolio: resolve(import.meta.dirname, 'portfolio/index.html'),
    },
})