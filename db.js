const { Pool } = require('pg');

const pool = new Pool({
  user: 'joyall',
  host: 'localhost',
  database: 'postgres',
  password: '12345qwert',
  port: 5477,
});

module.exports = pool;
