
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/productos"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5274, hash: 'e8d0fc55767a35e3f45cb938a24e37052d7e478ea20b1bd95f5c2881d01ede05', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1075, hash: 'd9e6f5e33f808a374d98cd0bb44cab18033bb83d2009aaf4c25925bd35dca908', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'productos/index.html': {size: 5572, hash: 'dae662357090724a9b9dcf059fc524802dbd9d1fa85ef4afc95244f08eac7da2', text: () => import('./assets-chunks/productos_index_html.mjs').then(m => m.default)},
    'index.html': {size: 32845, hash: 'f5ca9170c40ca26e745663698a3949d608b391368dac537801a3819fe91add98', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-PBAALENZ.css': {size: 231369, hash: 'f1CZJZAHEoo', text: () => import('./assets-chunks/styles-PBAALENZ_css.mjs').then(m => m.default)}
  },
};
