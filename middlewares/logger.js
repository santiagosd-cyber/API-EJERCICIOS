const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '../logs.txt'); // Se guarda en la raíz del proyecto

function logger(req, res, next) {
  const fecha = new Date().toLocaleString('es-AR'); // Fecha y hora completas
  const mensaje = `[${fecha}] [${req.method}] ${req.originalUrl}\n`;

  try {
    fs.appendFileSync(logPath, mensaje, 'utf-8');
  } catch (error) {
    console.error('Error escribiendo en el log:', error.message);
  }

  next();
}

module.exports = logger;