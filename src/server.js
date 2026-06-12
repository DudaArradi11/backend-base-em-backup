require('dotenv').config();

const app = require('./app');

const sequelize =
  require('./config/database');

const ensureDatabase =
  require('./config/ensureDatabase');

async function startServer() {
  try {

    // Verifica/cria banco
    await ensureDatabase();

    // Conecta ao PostgreSQL
    await sequelize.authenticate();

    console.log(
      'Conexão com PostgreSQL realizada com sucesso.'
    );

    // Cria tabela automaticamente
    await sequelize.sync();

    console.log(
      'Modelos sincronizados.'
    );

    const PORT =
      process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log('');
      console.log(
        `Servidor executando na porta ${PORT}`
      );
      console.log(
        `http://localhost:${PORT}`
      );
      console.log('');
    });

  } catch (error) {
    console.error(
      'Erro ao iniciar aplicação:',
      error
    );

    process.exit(1);
  }
}

startServer();