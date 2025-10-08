const mysql = require('mysql2/promise');
const config = require('./config');

class Database {
  constructor() {
    this.connection = null;
  }

  async connect() {
    try {
      console.log('🔄 Connecting to database...');
      this.connection = await mysql.createConnection(config);
      console.log('✅ Database connected successfully');
      
      // Create database if it doesn't exist
      await this.createDatabaseIfNotExists('database-1');
      
      return this.connection;
    } catch (error) {
      console.error('Database connection failed:', error.message);
      throw error;
    }
  }

  async createDatabaseIfNotExists(dbName) {
    try {
      await this.connection.execute(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
      await this.connection.query(`USE \`${dbName}\``);
      console.log(`Using database: ${dbName}`);
    } catch (error) {
      console.error(`Error creating database:`, error.message);
      throw error;
    }
  }

  async disconnect() {
    if (this.connection) {
      await this.connection.end();
      console.log('🔌 Database connection closed');
    }
  }

  // Users operations
  async getAllUsers() {
    try {
      const [rows] = await this.connection.execute('SELECT * FROM users ORDER BY created_at DESC');
      return rows;
    } catch (error) {
      console.error('Error fetching users:', error.message);
      throw error;
    }
  }

  async getUserById(id) {
    try {
      const [rows] = await this.connection.execute('SELECT * FROM users WHERE id = ?', [id]);
      return rows[0] || null;
    } catch (error) {
      console.error('Error fetching user:', error.message);
      throw error;
    }
  }

  async createUser(userData) {
    try {
      const { name, email } = userData;
      const [result] = await this.connection.execute(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        [name, email]
      );
      return { id: result.insertId, name, email };
    } catch (error) {
      console.error('Error creating user:', error.message);
      throw error;
    }
  }

  async updateUser(id, userData) {
    try {
      const { name, email } = userData;
      const [result] = await this.connection.execute(
        'UPDATE users SET name = ?, email = ? WHERE id = ?',
        [name, email, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error updating user:', error.message);
      throw error;
    }
  }

  async deleteUser(id) {
    try {
      const [result] = await this.connection.execute('DELETE FROM users WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error deleting user:', error.message);
      throw error;
    }
  }

  // Initialize database with sample data
  async initializeDatabase() {
    try {
      // Create users table if it doesn't exist
      await this.connection.execute(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) UNIQUE NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Check if table is empty and add sample data
      const [rows] = await this.connection.execute('SELECT COUNT(*) as count FROM users');
      if (rows[0].count === 0) {
        await this.connection.execute(`
          INSERT INTO users (name, email) VALUES 
          ('John Doe', 'john@example.com'),
          ('Jane Smith', 'jane@example.com'),
          ('Alice Johnson', 'alice@example.com')
        `);
        console.log('Sample data inserted');
      }
    } catch (error) {
      console.error('Error initializing database:', error.message);
      throw error;
    }
  }
}

module.exports = Database;
