

const { Pool } = require('pg');

// Verifica se esta em produção 
const isProduction = process.env.NODE_ENV === 'production';

// URL Do pgadmin
const connectionString = 'postgresql://user_gastos:oE8Af3wxT05sUVIyOnnSmT5WZI0FrYhD@dpg-d4obf8npm1nc73e36ve0-a.oregon-postgres.render.com/db_gastos_wtnc';

let pool;

if (isProduction) {
  
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    }
  });
} else {
 
  pool = new Pool({
    connectionString: connectionString,
    ssl: {
      rejectUnauthorized: false,
    }
  });
}

module.exports = { pool };