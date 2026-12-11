import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'API_PORT');
  return { server: { proxy: { '/api': `http://127.0.0.1:${env.API_PORT || '3001'}` } } };
});
