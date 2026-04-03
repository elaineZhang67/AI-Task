import { defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    react({ include: /\.[jt]sx?$/ }),
    {
      name: 'front-js-as-jsx',
      enforce: 'pre',
      async transform(code, id) {
        if (/\/front(?:-[\w]+)?\.js$/.test(id)) {
          return transformWithOxc(code, id, {
            lang: 'jsx',
            jsx: {
              runtime: 'automatic',
            },
          })
        }
      },
    },
  ],
  resolve: {
    alias: [
      {
        find: /^react$/,
        replacement: fileURLToPath(new URL('./node_modules/react/index.js', import.meta.url)),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: fileURLToPath(new URL('./node_modules/react/jsx-runtime.js', import.meta.url)),
      },
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: fileURLToPath(new URL('./node_modules/react/jsx-dev-runtime.js', import.meta.url)),
      },
    ],
  },
  server: {
    fs: {
      allow: [fileURLToPath(new URL('..', import.meta.url))],
    },
  },
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom/client'],
  },
})
