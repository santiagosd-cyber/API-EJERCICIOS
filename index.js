const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors');

const ejerciciosVista = require('./vista/ejerciciosVista');

const logger = require('./middlewares/logger');

app.use(express.json());

app.use(cors());

app.use(logger);
// Prefijo base
app.use('/api/ejercicios', ejerciciosVista);

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
