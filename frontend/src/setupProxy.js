// Optional local preview access to public media from an existing deployment.
// This runs only in the development server, never in a production build.
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  if (!process.env.PREVIEW_MEDIA_ORIGIN) return;
  app.use('/preview-media', createProxyMiddleware({
    target: process.env.PREVIEW_MEDIA_ORIGIN,
    changeOrigin: true,
    pathRewrite: {
      '^/preview-media': process.env.PREVIEW_MEDIA_PATH || '/api/media',
    },
  }));
};
