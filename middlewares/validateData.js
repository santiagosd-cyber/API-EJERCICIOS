function validateData(req, res, next) {
  const {nombre,musculo,dificultad,tipo,serie,repeticiones,descanso,equipamiento,ayuda_entrenamiento} = req.body;

  // Campos obligatorios
  if (!nombre || !musculo || !dificultad || !tipo || serie === undefined || repeticiones === undefined || descanso === undefined || equipamiento === undefined || ayuda_entrenamiento === undefined
  ) {
    return res.status(400).json({ mensaje: 'Faltan campos obligatorios.' });
  }

  // Validar tipos
  if (
    typeof nombre !== 'string' || typeof musculo !== 'string' || typeof dificultad !== 'string' || typeof tipo !== 'string'
  ) {
    return res.status(400).json({ mensaje: 'Los campos nombre, musculo, dificultad y tipo deben ser textos.' });
  }

  if (!Number.isInteger(serie) || !Number.isInteger(repeticiones) || !Number.isInteger(descanso)) {
    return res.status(400).json({ mensaje: 'Los campos serie, repeticiones y descanso deben ser enteros.' });
  }

  if (typeof equipamiento !== 'boolean' || typeof ayuda_entrenamiento !== 'boolean') {
    return res.status(400).json({ mensaje: 'Los campos equipamiento y ayuda_entrenamiento deben ser booleanos.' });
  }

  // Normalizar strings
  req.body.nombre = nombre.trim();
  req.body.musculo = musculo.trim();
  req.body.dificultad = dificultad.trim();
  req.body.tipo = tipo.trim();

  next();
}

function validarActualizar(req, res, next) {
  const datos = req.body;
  if (Object.keys(datos).length === 0) {
    return res.status(400).json({ mensaje: 'Debe enviar al menos un campo para actualizar' });
  }
  if (datos.id) {
    return res.status(400).json({ mensaje: 'No se puede modificar el ID del ejercicio' });
  }

  // Validar tipos si existen
  if (datos.nombre && typeof datos.nombre !== 'string')
     return res.status(400).json({ mensaje: 'Nombre debe ser texto' });
  if (datos.musculo && typeof datos.musculo !== 'string')
    return res.status(400).json({ mensaje: 'Musculo debe ser texto' });
  if (datos.dificultad && typeof datos.dificultad !== 'string')
    return res.status(400).json({ mensaje: 'Dificultad debe ser texto' });
  if (datos.tipo && typeof datos.tipo !== 'string')
    return res.status(400).json({ mensaje: 'Tipo debe ser texto' });

  if (datos.serie !== undefined && !Number.isInteger(datos.serie))
    return res.status(400).json({ mensaje: 'Serie debe ser entero' });
  if (datos.repeticiones !== undefined && !Number.isInteger(datos.repeticiones))
    return res.status(400).json({ mensaje: 'Repeticiones debe ser entero' });
  if (datos.descanso !== undefined && !Number.isInteger(datos.descanso))
    return res.status(400).json({ mensaje: 'Descanso debe ser entero' });

  if (datos.equipamiento !== undefined && typeof datos.equipamiento !== 'boolean')
    return res.status(400).json({ mensaje: 'Equipamiento debe ser booleano' });
  if (datos.ayuda_entrenamiento !== undefined && typeof datos.ayuda_entrenamiento !== 'boolean')
    return res.status(400).json({ mensaje: 'ayuda_entrenamiento debe ser booleano' });

  // Normalizar strings si existen
  ['nombre', 'musculo', 'dificultad', 'tipo'].forEach(campo => {
    if (datos[campo]) datos[campo] = datos[campo].trim();
  });

  next();
}

module.exports = {
  validateData,
  validarActualizar
};