// app/frontend/vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

const BACKEND = 'http://127.0.0.1:50505'; // ← change this if your backend runs elsewhere

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      'vaul@1.1.2': 'vaul',
      'sonner@2.0.3': 'sonner',
      'recharts@2.15.2': 'recharts',
      'react-resizable-panels@2.1.7': 'react-resizable-panels',
      'react-hook-form@7.55.0': 'react-hook-form',
      'react-day-picker@8.10.1': 'react-day-picker',
      'next-themes@0.4.6': 'next-themes',
      'lucide-react@0.487.0': 'lucide-react',
      'input-otp@1.4.2': 'input-otp',

      // --- Keep your explicit Figma asset mappings (critical for build) ---
      'figma:asset/eccd4b52be1153de1611d51d2ef97158813b87ff.png':
        path.resolve(__dirname, './src/assets/eccd4b52be1153de1611d51d2ef97158813b87ff.png'),
      'figma:asset/554bb98a0b34aaab57c948e8352c328ad092342f.png':
        path.resolve(__dirname, './src/assets/554bb98a0b34aaab57c948e8352c328ad092342f.png'),
      'figma:asset/22bd890c8c64908fe41d55a2d656243d8cacae97.png':
        path.resolve(__dirname, './src/assets/22bd890c8c64908fe41d55a2d656243d8cacae97.png'),
      'figma:asset/21766b5b1431cad7da6561bdaeae32a894d3d6d7.png':
        path.resolve(__dirname, './src/assets/21766b5b1431cad7da6561bdaeae32a894d3d6d7.png'),

      'embla-carousel-react@8.6.0': 'embla-carousel-react',
      'cmdk@1.1.1': 'cmdk',
      'class-variance-authority@0.7.1': 'class-variance-authority',
      '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
      '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
      '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
      '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
      '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
      '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
      '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
      '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
      '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
      '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
      '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
      '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
      '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
      '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
      '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
      '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
      '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
      '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
      '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
      '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
      '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
      '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
      '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',

      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: path.resolve(__dirname, '../backend/static'),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: true,   // ensure local testing uses exactly :3000 (good for Entra redirect)
    open: true,
    proxy: {
      // Backend endpoints used by your app
      '/config':        { target: BACKEND, changeOrigin: true },
      '/auth_setup':    { target: BACKEND, changeOrigin: true },
      '/auth':          { target: BACKEND, changeOrigin: true, ws: true },
      '/chat':          { target: BACKEND, changeOrigin: true, ws: true },

      // (Optional) If you later standardize on /api/*:
      // '/api': { target: BACKEND, changeOrigin: true, ws: true },
    },
  },
  optimizeDeps: {
    include: ["@azure/msal-react", "@azure/msal-browser"],
  },

});
