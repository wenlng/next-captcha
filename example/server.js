const express = require('express');
const { publicDir } = require('./lib/paths');
const clickRoutes = require('./routes/click');
const slideRoutes = require('./routes/slide');
const rotateRoutes = require('./routes/rotate');
const { cleanupExpiredCaptchas } = require('./lib/store');

const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicDir));

app.use('/api/captcha/click', clickRoutes);
app.use('/api/captcha/slide', slideRoutes);
app.use('/api/captcha/rotate', rotateRoutes);

setInterval(() => {
  cleanupExpiredCaptchas();
}, 60000);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('API endpoints:');
  console.log('  GET /api/captcha/click/generate - Generate click captcha');
  console.log('  POST /api/captcha/click/verify - Verify click captcha');
  console.log('  GET /api/captcha/slide/generate - Generate slide captcha');
  console.log('  GET /api/captcha/slide/region/generate - Generate region slide captcha');
  console.log('  POST /api/captcha/slide/verify - Verify slide captcha');
  console.log('  GET /api/captcha/rotate/generate - Generate rotate captcha');
  console.log('  POST /api/captcha/rotate/verify - Verify rotate captcha');
});
