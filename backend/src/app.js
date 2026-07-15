const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const path = require('path');

const config = require('./shared/config/env');
const routes = require('./routes');
const { apiLimiter } = require('./shared/middlewares/rateLimiter');
const { errorHandler, notFound } = require('./shared/middlewares/error.middleware');

const app = express();

// Security headers. Allow cross-origin loading of uploaded images/PDFs
// (otherwise helmet's default CORP policy blocks the frontend from
// rendering them from a different origin).
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

app.use(
  cors({
    origin: config.clientUrl,
    credentials: true,
  })
);

app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(mongoSanitize()); // strips $/. operators from req.body/query/params to prevent NoSQL injection

if (config.env !== 'test') {
  app.use(morgan(config.env === 'production' ? 'combined' : 'dev'));
}

// Serves uploaded property images, agent photos, brochures, etc.
app.use('/uploads', express.static(path.join(__dirname, 'shared', 'uploads')));

app.use('/api/v1', apiLimiter, routes);

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Real Estate Backend API', docs: '/api/v1/health' });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
