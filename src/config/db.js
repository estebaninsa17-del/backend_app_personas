const { Pool } = require('pg');
require('dotenv').config();

// Con Supabase lo mas simple es usar la cadena de conexion completa (DATABASE_URL)
// que copias en Project Settings > Database > Connection string (modo URI).
// ssl: { rejectUnauthorized: false } es necesario porque Supabase exige SSL
// y en desarrollo no validamos el certificado contra una CA local.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

module.exports = pool;
