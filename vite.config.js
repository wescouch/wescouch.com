import { resolve } from 'node:path'
import { globSync } from 'glob';
import { defineConfig } from 'vite'


// Automatically find all portfolio HTML files
const portfolioPages = globSync('portfolio/*.html').reduce((pages, file) => {
    const name = file
        .replace(/^portfolio\//, '')
        .replace(/.html$/, '');

    pages[name] = resolve(import.meta.dirname, file);

    return pages;

}, {});

export default defineConfig({
    base: '/',
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                about: resolve(import.meta.dirname, 'about/index.html'),
                portfolio: resolve(import.meta.dirname, 'portfolio/index.html'),
                ...portfolioPages
            }
        }
    }
});