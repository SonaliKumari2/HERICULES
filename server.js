/**
 * Hericule API — Express entry (MVC backend)
 *
 * Middleware order matters:
 * 1. Body parser, CORS, logging
 * 2. API routes (/api/*)
 * 3. notFound → errorHandler (LAST — catches all errors centrally)
 */
require('dotenv').config();

if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'hericule_dev_secret_change_in_production';
  console.warn('JWT_SECRET not set – using development default');
}

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const apiRoutes = require('./routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

connectDB().catch((err) => {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
});

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
  })
);
app.use(express.json({ limit: '10kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Hericule API' });
});

app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Hericule API running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`
  );
});

module.exports = app;
