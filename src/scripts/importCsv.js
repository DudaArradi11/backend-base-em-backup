require('dotenv').config();

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const ensureDatabase =
  require('../config/ensureDatabase');

const sequelize =
  require('../config/database');

const LeituraRepository =
  require('../repositories/LeituraRepository');

const LeituraRequestDTO =
  require('../dtos/LeituraRequestDTO');

async function importarCSV() {

  const limparAntes =
    process.argv.includes('--clear');

  try {

    await ensureDatabase();

    await sequelize.authenticate();

    await sequelize.sync();

    if (limparAntes) {
      await LeituraRepository.deleteAll();

      console.log(
        'Tabela limpa antes da importação.'
      );
    }

    const csvPath = path.resolve(
      __dirname,
      '../../data/em.csv'
    );

    const leituras = [];

    await new Promise((resolve, reject) => {

      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', row => {

          try {

            const dto =
              new LeituraRequestDTO(row);

            dto.validate();

            leituras.push(
              dto.toObject()
            );

          } catch (error) {

            console.warn(
              'Linha ignorada:',
              error.message
            );

          }

        })
        .on('end', resolve)
        .on('error', reject);

    });

    await LeituraRepository.bulkCreate(
      leituras
    );

    console.log(
      `${leituras.length} registros importados com sucesso.`
    );

  } catch (error) {

    console.error(
      'Erro na importação:',
      error.message
    );

  } finally {

    await sequelize.close();

  }
}

importarCSV();