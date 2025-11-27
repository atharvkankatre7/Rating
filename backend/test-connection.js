const { Pool } = require('pg');
require('dotenv').config();

console.log('Testing database connection...');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Found' : 'NOT FOUND');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Connection FAILED:', err.message);
    console.error('\n💡 This means the password is incorrect.');
    console.error('💡 Please try one of these:');
    console.error('   1. Open pgAdmin and check/reset the password');
    console.error('   2. Try common passwords: postgres, admin, 123456');
    console.error('   3. Reset password: ALTER USER postgres PASSWORD \'postgres\';');
    process.exit(1);
  } else {
    console.log('✅ Connection SUCCESSFUL!');
    console.log('Current time:', res.rows[0].now);
    process.exit(0);
  }
});

