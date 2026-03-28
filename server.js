require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get('/api/download', async (req, res) => {
  const url = req.query.url;
  
  if (!url || (!url.includes('instagram.com') && !url.includes('instagr.am'))) {
    return res.status(400).json({ error: 'URL do Instagram inválida fornecida.' });
  }

  console.log(`Recebida requisição para extração (Mock Educacional) da URL: ${url}`);
  
  try {
    // Simulando tempo de processamento e latência de rede comuns (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Retornando um link direto mockado publicamente seguro
    const videoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4';

    console.log('Simulação concluída! Retornando o link do vídeo de teste para o front-end.');
    res.json({ videoUrl });

  } catch (error) {
    console.error('Erro detalhado:', error.message);
    res.status(500).json({ error: 'Erro interno ao processar a simulação educacional.' });
  }
});
