require('dotenv').config();

const { Client } = require('pg');

async function ensureDatabase() {
  const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_MAINTENANCE_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });

  try {
    await client.connect();

    const result = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [process.env.DB_NAME]
    );

    if (result.rowCount === 0) {
      await client.query(
        `CREATE DATABASE ${process.env.DB_NAME}`
      );

      console.log(
        `Banco ${process.env.DB_NAME} criado com sucesso.`
      );
    } else {
      console.log(
        `Banco ${process.env.DB_NAME} já existe.`
      );
    }
  } catch (error) {
    console.error(
      'Erro ao verificar/criar banco:',
      error.message
    );
    throw error;
  } finally {
    await client.end();
  }
}

module.exports = ensureDatabase;