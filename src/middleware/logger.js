import pino from 'pino-http';

export const logger = pino({
  level: 'info',
  customSuccessMessage: (req, res, responseTime) =>
    `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`,
  customErrorMessage: (req, res, err, responseTime) =>
    `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms - ${err.message}`,
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'HH:MM:ss',
      ignore: 'pid,hostname',
      hideObject: true,
    },
  },
});
