import pkg from 'pg';
const { Client } = pkg;

async function setupDatabase() {
  const adminClient = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'shotlink123',
    database: 'postgres',
  });

  try {
    console.log('Connecting to PostgreSQL...');
    await adminClient.connect();
    console.log('✓ Connected to PostgreSQL');

    // Check if database exists
    const result = await adminClient.query(
      "SELECT 1 FROM pg_database WHERE datname = 'shotlink'"
    );

    if (result.rows.length === 0) {
      console.log('Creating shotlink database...');
      await adminClient.query('CREATE DATABASE shotlink');
      console.log('✓ Database created');
    } else {
      console.log('✓ Database already exists');
    }

    await adminClient.end();
    console.log('\n✓ Database setup complete!');
    console.log('\nNow run: npm run prisma:migrate');
  } catch (error) {
    console.error('✗ Error:', error.message);
    process.exit(1);
  }
}

setupDatabase();
