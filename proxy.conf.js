module.exports = [{
  context: ['/products', '/images', '/orders', '/image', '/registeruser', '/checkUserName',
            '/basicauth', '/greeting', '/logout', '/login'],
  target: process.env.STORE_API || 'http://127.0.0.1:7776',
  changeOrigin: false
}];
