require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'dev',
  port: process.env.PORT || 3000,
  dbuser: process.env.DB_USER ,
  dbpassword: process.env.DB_PASSWORD ,
  dbname: process.env.DB_NAME ,
  dbhost: process.env.DB_HOST ,
  dbport: process.env.DB_PORT 
};
  
module.exports = { config };   // ← Importante