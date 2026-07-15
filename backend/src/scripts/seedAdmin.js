/**
 * One-time setup script. Since there is no registration endpoint (single
 * admin role, per spec), the first admin account must be created this way:
 *   npm run seed:admin
 * Reads ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD from .env.
 */
const config = require('../shared/config/env');
const { connectDB, disconnectDB } = require('../shared/database/connect');
const Admin = require('../modules/auth/model');

async function seedAdmin() {
  if (!config.admin.email || !config.admin.password) {
    console.error('[seed] ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email: config.admin.email });
  if (existing) {
    console.log(`[seed] Admin with email ${config.admin.email} already exists. Skipping.`);
  } else {
    await Admin.create({
      name: config.admin.name,
      email: config.admin.email,
      password: config.admin.password,
    });
    console.log(`[seed] Admin account created: ${config.admin.email}`);
    console.log('[seed] Please log in and change the password immediately.');
  }

  await disconnectDB();
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});
