require('dotenv').config();

const ensureDatabase =
  require('../config/ensureDatabase');

const sequelize =
  require('../config/database');

const Leitura =
  require('../models/Leitura');

async function resetarTabela() {

  try {

    await ensureDatabase();

    await sequelize.authenticate();

    await sequelize.sync();

    await Leitura.destroy({
      where: {},
      truncate: true,
      restartIdentity: true
    });

    console.log(
      'Tabela leituras limpa com sucesso.'
    );

  } catch (error) {

    console.error(
      'Erro ao limpar tabela:',
      error.message
    );

  } finally {

    await sequelize.close();

  }
}

resetarTabela();