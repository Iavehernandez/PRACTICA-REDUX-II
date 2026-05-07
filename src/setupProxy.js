Proxy.js

const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://theaudiodb.com',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '', // quita el prefijo /api
      },
    })
  );
};