// Database configuration
const config = {
  host: 'database-1.cr6iwa6i4rvb.us-east-1.rds.amazonaws.com',
  port: 3306,
  user: 'admin',
  password: 'Ouattar123456789',
  // Don't specify database initially - we'll create it and switch to it
  ssl: false // Set to true if your RDS requires SSL
};

module.exports = config;
