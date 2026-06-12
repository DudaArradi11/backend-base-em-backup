require('dotenv').config();

const axios = require('axios');

const BASE_URL =
  `http://localhost:${process.env.PORT || 3000}`;

async function testarAPI() {

  try {

    console.log('\n=== HEALTH ===');

    const health =
      await axios.get(
        `${BASE_URL}/api/health`
      );

    console.log(health.data);

    console.log('\n=== LISTAGEM ===');

    const lista =
      await axios.get(
        `${BASE_URL}/api/leituras?page=1&limit=5`
      );

    console.log(lista.data);

    console.log('\n=== CRIAÇÃO ===');

    const criada =
      await axios.post(
        `${BASE_URL}/api/leituras`,
        {
          station_id:
            'EM-TESTE-01',
          timestamp:
            '2026-06-01T08:00:00-03:00',
          temperature_c: 26.7,
          humidity_pct: 72.4
        }
      );

    console.log(criada.data);

    const id =
      criada.data.data.id;

    console.log(
      '\n=== BUSCA POR ID ==='
    );

    const leitura =
      await axios.get(
        `${BASE_URL}/api/leituras/${id}`
      );

    console.log(leitura.data);

  } catch (error) {

    console.error(
      'Erro no teste:',
      error.response?.data ||
      error.message
    );

  }
}

testarAPI();