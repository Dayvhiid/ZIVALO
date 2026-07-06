const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const requestLogger = require('./middleware/logger');
const logger = require('./utils/logger');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const medicalProfileRoutes = require('./routes/medicalProfile');
const contactRoutes = require('./routes/contacts');
const safetySettingsRoutes = require('./routes/safetySettings');
const incidentRoutes = require('./routes/incidents');
const dispatchRoutes = require('./routes/dispatches');
const responderRoutes = require('./routes/responders');
const evidenceRoutes = require('./routes/evidence');
const notificationRoutes = require('./routes/notifications');
const errorHandler = require('./middleware/errorHandler');

if (process.env.SENTRY_DSN) {
  try {
    const Sentry = require('@sentry/node');
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV || 'development',
      tracesSampleRate: parseFloat(process.env.SENTRY_TRACES_SAMPLE_RATE || '0.1'),
    });
    logger.info('Sentry initialized');
  } catch (error) {
    logger.warn('Failed to initialize Sentry', { error: error.message });
  }
}

const app = express();

app.use(helmet());
app.use(cors());
app.use(requestLogger);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/medical-profile', medicalProfileRoutes);
app.use('/api/v1/contacts', contactRoutes);
app.use('/api/v1/safety-settings', safetySettingsRoutes);
app.use('/api/v1/incidents', incidentRoutes);
app.use('/api/v1/dispatches', dispatchRoutes);
app.use('/api/v1/responders', responderRoutes);
app.use('/api/v1/evidence', evidenceRoutes);
app.use('/api/v1/notifications', notificationRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    code: 'NOT_FOUND',
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.use(errorHandler);

module.exports = app;
