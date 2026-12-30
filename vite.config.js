import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

function copyRootIndex () {
  return {
    name: 'copy-root-index',
    closeBundle () {
      const nestedIndex = resolve(__dirname, 'dist/iJerky/index.html')
      const rootIndex = resolve(__dirname, 'dist/index.html')
      if (existsSync(nestedIndex)) {
        mkdirSync(resolve(__dirname, 'dist'), { recursive: true })
        copyFileSync(nestedIndex, rootIndex)
      }
    }
  }
}

export default defineConfig(({ command, mode }) => {
  const isBuild = command === 'build'

  return {
    base: isBuild ? '/iJerky/' : '/',
    publicDir: 'static',
    define: {
      'process.env.NODE_ENV': JSON.stringify(mode)
    },
    plugins: [vue(), isBuild && copyRootIndex()].filter(Boolean),
    resolve: {
      extensions: ['.mjs', '.js', '.json', '.vue'],
      alias: {
        '@': resolve(__dirname, 'src'),
        '@material': resolve(__dirname, 'src/styles/vue-material')
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [
            resolve(__dirname, 'src/styles/vue-material'),
            resolve(__dirname, 'node_modules')
          ],
          silenceDeprecations: ['import', 'global-builtin', 'slash-div', 'color-functions', 'legacy-js-api']
        }
      }
    },
    server: {
      host: 'localhost',
      port: 9001,
      strictPort: true,
      proxy: {
        '/api/iJerky': {
          target: 'http://127.0.0.1:9002',
          changeOrigin: true
        }
      }
    },
    build: {
      outDir: isBuild ? 'dist/iJerky' : 'dist',
      emptyOutDir: true,
      sourcemap: true
    }
  }
})
