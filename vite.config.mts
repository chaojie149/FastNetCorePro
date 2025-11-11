import { defineConfig, loadEnv } from 'vite';
import react from "@vitejs/plugin-react";
import tsconfigPaths from 'vite-tsconfig-paths';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = env.VITE_APP_BASE_NAME || '/';
  const PORT = 3000;

  return {
    base: API_URL,
    server: {
      open: true,
      port: PORT,
      host: true,
      proxy: {
        // 本地转发 /api → 后端地址
        '/api': {
          target: 'http://localhost:5000', // 你的后端地址
          changeOrigin: true,             // 修改 origin
          rewrite: (path) => {
            let _path = path.replace('/api', '')
            console.log(_path)
            return _path;
          } // 转发时去掉 /api 前缀
        }
      }
    },
    preview: {
      open: true,
      host: true
    },
    define: {
      global: 'window'
    },
    resolve: {
      alias: {
        '@ant-design/icons': path.resolve(__dirname, 'node_modules/@ant-design/icons')
      }
    },
    plugins: [react(), tsconfigPaths()],
    optimizeDeps: {
      include: ['@mui/material/Tooltip', 'react', 'react-dom', 'react-router-dom']
    }
  };
});
