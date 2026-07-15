const app = require('./app');
const config = require('./shared/config/env');
const { connectDB, disconnectDB } = require('./shared/database/connect');

let server;

async function start() {
  await connectDB();

  server = app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] Listening on port ${config.port} (${config.env})`);
  });
}

function shutdown(signal) {
  // eslint-disable-next-line no-console
  console.log(`\n[server] ${signal} received, shutting down gracefully...`);
  server?.close(async () => {
    await disconnectDB();
    process.exit(0);
  });

  // Force-exit if connections don't close in time.
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('[server] Unhandled rejection:', reason);
  shutdown('unhandledRejection');
});

start();
