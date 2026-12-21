import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
	plugins: [react()],
	// Split big libraries into their own files so browsers load them in parallel and keep them cached between visits.
	build: isSsrBuild
		? {}
		: {
				rollupOptions: {
					output: {
						manualChunks: {
							react: ['react', 'react-dom', 'react-router-dom'],
							motion: ['framer-motion'],
						},
					},
				},
			},
	optimizeDeps: {
		exclude: ['lucide-react'],
	},
	// `vite preview` is only used for local/temporary previews: keep them out of search engines.
	preview: {
		port: 4173,
		headers: { 'X-Robots-Tag': 'noindex, nofollow' },
	},
	server: {
		port: 3000,
		proxy: {
			'/api': {
				target: 'http://localhost:3000',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
				configure: (proxy, _options) => {
					proxy.on('error', (err, _req, _res) => {
						console.log('proxy error', err);
					});
					proxy.on('proxyReq', (proxyReq, req, _res) => {
						console.log('Sending Request to the Target:', req.method, req.url);
					});
					proxy.on('proxyRes', (proxyRes, req, _res) => {
						console.log(
							'Received Response from the Target:',
							proxyRes.statusCode,
							req.url
						);
					});
				},
			},
		},
	},
}));
