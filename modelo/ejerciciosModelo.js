const fs = require('fs');
const path = require('path');

const ubicacionArchivo = path.join(__dirname, '../data_base/dataEjercicios.json');

function leerArchivo() {
  try {
    const data = fs.readFileSync(ubicacionArchivo, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error al leer el archivo de ejercicios:', error.message);
    return [];
  }
}

function guardarArchivo(ejercicios) {
  try {
    fs.writeFileSync(ubicacionArchivo, JSON.stringify(ejercicios, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error al escribir en el archivo de ejercicios:', error.message);
  }
}

function traerEjercicios() {
  return leerArchivo();
}

function traerEjerciciosMusculo(musculo) {
  return leerArchivo().filter(ejercicio => ejercicio.musculo.toLowerCase() === musculo.toLowerCase());
}

function traerEjerciciosDificultad(dificultad) {
  return leerArchivo().filter(ejercicio => ejercicio.dificultad.toLowerCase() === dificultad.toLowerCase());
}

function traerEjerciciosPorQuery(query) {
  const ejercicios = leerArchivo();
  return ejercicios.filter(ejercicio => {
    return Object.keys(query).every(key => {
      return ejercicio[key] && ejercicio[key].toString().toLowerCase() === query[key].toLowerCase();
    });
  });
}

function agregarEjercicio(nuevoEjercicio) {
  const ejercicios = leerArchivo();

  // Normalizar strings
  nuevoEjercicio.nombre = nuevoEjercicio.nombre.trim();
  nuevoEjercicio.musculo = nuevoEjercicio.musculo.trim();
  nuevoEjercicio.dificultad = nuevoEjercicio.dificultad.trim();
  nuevoEjercicio.tipo = nuevoEjercicio.tipo.trim();

  // Generar ID
  nuevoEjercicio.id = ejercicios.length > 0 ? ejercicios[ejercicios.length - 1].id + 1 : 1;

  ejercicios.push(nuevoEjercicio);
  guardarArchivo(ejercicios);
  return nuevoEjercicio;
}

function modificarEjercicio(id, ejercicioModificado) {
  const ejercicios = leerArchivo();
  const index = ejercicios.findIndex(e => e.id === id);
  if (index !== -1) {
    // Normalizar strings si vienen
    ['nombre', 'musculo', 'dificultad', 'tipo'].forEach(campo => {
      if (ejercicioModificado[campo]) {
        ejercicioModificado[campo] = ejercicioModificado[campo].trim();
      }
    });

    ejercicios[index] = { ...ejercicios[index], ...ejercicioModificado };
    guardarArchivo(ejercicios);
    return ejercicios[index];
  }
  return null;
}

function eliminarEjercicio(id) {
  const ejercicios = leerArchivo();
  const index = ejercicios.findIndex(e => e.id === id);
  if (index !== -1) {
    ejercicios.splice(index, 1);
    guardarArchivo(ejercicios);
    return true;
  }
  return false;
}

module.exports = {
  traerEjercicios,
  traerEjerciciosMusculo,
  traerEjerciciosDificultad,
  traerEjerciciosPorQuery,
  agregarEjercicio,
  modificarEjercicio,
  eliminarEjercicio
};