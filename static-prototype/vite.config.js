import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        reviews: resolve(__dirname, 'reviews/index.html'),
        article: resolve(__dirname, 'reviews/article.html'),
        login: resolve(__dirname, 'login.html'),
        onboarding: resolve(__dirname, 'onboarding.html'),
        app: resolve(__dirname, 'app.html'),
        about: resolve(__dirname, 'about.html'),
        colophon: resolve(__dirname, 'colophon.html'),
        tipline: resolve(__dirname, 'tip-line.html'),
      },
    },
  },
});
