import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
  plugins: [
    solidPlugin(),
    {
      name: 'content-type-charset',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/llms.txt') {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          } else if (req.url === '/api/profile') {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
          } else if (req.url === '/card') {
            res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
          }
          next();
        });
      },
    },
  ],
});
