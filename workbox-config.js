module.exports = {
  globDirectory: './',
  globPatterns: [
    '**/*.{html,js,css,json,png,svg,ico}'
  ],
  swDest: 'sw.js',
  ignoreURLParametersMatching: [
    /^utm_/,
    /^fbclid$/
  ],
  runtimeCaching: [
    {
      // Para documentos HTML → estrategia NetworkFirst
      urlPattern: ({request}) => request.destination === 'document',
      handler: 'NetworkFirst',
      options: {
        cacheName: 'html-cache',
      }
    },
    {
      // Para estilos y scripts → estrategia StaleWhileRevalidate
      urlPattern: ({request}) => 
        request.destination === 'style' || request.destination === 'script',
      handler: 'StaleWhileRevalidate',
      options: {
        cacheName: 'assets-cache',
      }
    },
    {
      // Para imágenes e íconos → estrategia CacheFirst
      urlPattern: ({request}) => request.destination === 'image',
      handler: 'CacheFirst',
      options: {
        cacheName: 'image-cache',
        expiration: {
          maxEntries: 20, // guarda máximo 20 imágenes
        }
      }
    }
  ]
};
