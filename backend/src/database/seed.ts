import pool from '../config/database';
import bcrypt from 'bcryptjs';

async function seed() {
  const client = await pool.connect();
  
  try {
    console.log('🌱 Seeding database...');

    // Create default admin user
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    
    await client.query(`
      INSERT INTO users (name, email, password, address, role)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (email) DO NOTHING
    `, [
      'System Administrator Account',
      'admin@admin.com',
      hashedPassword,
      '123 Admin Street, Admin City, Admin Country',
      'admin'
    ]);

    console.log('✅ Seed data inserted successfully!');
    console.log('\n📝 Default Admin Credentials:');
    console.log('   Email: admin@admin.com');
    console.log('   Password: Admin@123\n');
  } catch (error) {
    console.error('❌ Seed error:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();

