import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }  // Required for Render
});

pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL on Render'))
  .catch(err => console.error('❌ PostgreSQL connection error:', err));

export default pool;
