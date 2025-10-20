const express = require('express');
const app = express();

app.use(express.json());

// Tu API
app.get('/api', (req, res) => {
  res.json({ status: 'API funcionando!' });
});

// Export para Vercel
module.exports = app;
