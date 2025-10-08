const mysql = require('mysql2/promise');

// Test connection without specifying a database
async function testConnection() {
  const config = {
    host: 'database-1.cr6iwa6i4rvb.us-east-1.rds.amazonaws.com',
    port: 3306,
    user: 'admin',
    password: 'Ouattar123456789',
    // Don't specify database initially
    connectTimeout: 30000
  };

  let connection = null;
  
  try {
    console.log('Testing basic connection to RDS...');
    console.log(`Host: ${config.host}:${config.port}`);
    console.log(`User: ${config.user}`);
    
    connection = await mysql.createConnection(config);
    console.log('Basic connection successful!');
    
    // Test a simple query
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('Query test successful:', rows[0]);
    
    // Show available databases
    const [databases] = await connection.execute('SHOW DATABASES');
    console.log('📊 Available databases:');
    databases.forEach(db => console.log(`  - ${db.Database}`));
    
    // Create database if it doesn't exist
    console.log('\nCreating database "database-1" if it doesn\'t exist...');
    await connection.execute('CREATE DATABASE IF NOT EXISTS `database-1`');
    console.log('Database "database-1" is ready');
    
    // Switch to the database using query instead of execute
    await connection.query('USE `database-1`');
    console.log('Now using database "database-1"');
    
  } catch (error) {
    console.error('Connection failed:', error.message);
    console.error('Error code:', error.code);
    
    } finally {
        if (connection) {
            await connection.end();
            console.log('Connection closed');
        }
    }
}
testConnection().catch(console.error);
