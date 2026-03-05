/**
 * ──────────────────────────────────────────────────────────────
 * Mr.Dr. Backend — Database Connection Utility
 * ──────────────────────────────────────────────────────────────
 * Handles MongoDB connection via Mongoose with retry logic
 * and clean error reporting.
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Mongoose 8 uses the new connection string parser by default.
      // These options are kept explicit for clarity.
      autoIndex: true,
    });

    console.log(`✅  MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('❌  MongoDB Connection Error:');
    console.error(`   → ${error.message}`);
    console.error('');
    console.error('   Troubleshooting:');
    console.error('   1. Ensure MongoDB is running  →  brew services start mongodb-community');
    console.error('   2. Check MONGO_URI in .env    →  mongodb://localhost:27017/mrdr');
    console.error('   3. Verify network / firewall settings');
    console.error('');

    // Exit with failure — let process manager (pm2 / nodemon) restart
    process.exit(1);
  }

  // ── Connection event listeners for runtime monitoring ──
  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️   MongoDB disconnected. Attempting reconnection...');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('🔄  MongoDB reconnected successfully.');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`❌  MongoDB runtime error: ${err.message}`);
  });
};

module.exports = connectDB;
