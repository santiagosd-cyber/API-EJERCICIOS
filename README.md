**API REST - Ejercicios de Entrenamiento**

**Tema elegido:** Ejercicios de fuerza y acondicionamiento.
Motivo: Elegí este tema porque quería practicar Node.js y Express trabajando con datos que puedo relacionar con entrenamiento físico, haciendo la experiencia más entretenida y práctica.

Esta API REST permite Crear, Leer, Actualizar y Eliminar ejercicios de un archivo JSON que simula una base de datos.
Incluye middlewares personalizados, consultas por params y query, y validaciones robustas para mantener los datos correctos.

**Estructura del proyecto**
M_Api_ejercicios/
├── controlador/
│   └── ejerciciosControlador.js
├── data_base/
│   └── dataEjercicios.json
├── middlewares/
│   ├── logger.js
│   └── validateData.js
├── modelo/
│   └── ejerciciosModelo.js
├── vista/
│   └── ejerciciosVista.js
├── index.js
├── logs.txt
├── package.json
└── package-lock.json

**Función de cada carpeta**

Controlador: Lógica de negocio (listar, crear, actualizar, eliminar ejercicios).

Data: Archivo JSON que simula la base de datos.

Middlewares: Funciones que se ejecutan antes o después de las rutas (logger y validateData).

Modelo: Manejo de lectura y escritura del JSON usando fs.

Vista: Define las rutas y conecta con el controlador.

index.js: Punto de entrada del servidor Express.

logs.txt: Archivo donde se guardan los registros de peticiones.

**Endpoints documentados**
Método	Ruta	Descripción	Ejemplo de uso
GET	/api/ejercicios/	Obtiene todos los ejercicios	/api/ejercicios/
GET	/api/ejercicios/:id	Obtiene un ejercicio por su ID	/api/ejercicios/3
GET	/api/ejercicios/musculo/:musculo	Filtra ejercicios por músculo	/api/ejercicios/musculo/piernas
GET	/api/ejercicios/dificultad/:dificultad	Filtra ejercicios por dificultad	/api/ejercicios/dificultad/media
GET	/api/ejercicios/filtro/?musculo=&dificultad=	Filtra ejercicios por query opcional	/api/ejercicios/filtro/?musculo=pecho&dificultad=fácil
POST	/api/ejercicios/	Crea un nuevo ejercicio	JSON en body (ejemplo abajo)
PUT	/api/ejercicios/actualizar/:id	Actualiza un ejercicio existente (parcial permitido)	/api/ejercicios/actualizar/2
DELETE	/api/ejercicios/eliminar/:id	Elimina un ejercicio por ID	/api/ejercicios/eliminar/1
Ejemplo de creación (POST /api/ejercicios/)
{
  "nombre": "Sentadillas",
  "musculo": "piernas",
  "dificultad": "media",
  "serie": 4,
  "repeticiones": 12,
  "descanso": 60,
  "equipamiento": true,
  "tipo": "fuerza",
  "ayuda_entrenamiento": true
}

Middlewares implementados
logger.js

Registra cada solicitud HTTP mostrando fecha y hora, método y URL.

Guarda todos los registros en logs.txt.

**Ejemplo de log:**

[02/11/2025 12:30:45] [GET] /api/ejercicios/

validateData.js

Verifica que los campos obligatorios existan al crear un ejercicio.

Valida tipos de datos: strings, enteros y booleanos.

Permite actualización parcial: se puede enviar solo los campos que quieras modificar.

No permite modificar el id durante la actualización.

Normaliza los strings para evitar duplicados por mayúsculas/minúsculas.

**Ejemplos de uso en Postman**
GET – Obtener todos los ejercicios

Método: GET

URL: http://localhost:3000/api/ejercicios/

Respuesta:

[
  {
    "id": 1,
    "nombre": "Sentadillas",
    "musculo": "piernas",
    "dificultad": "media",
    "serie": 4,
    "repeticiones": 12,
    "descanso": 60,
    "equipamiento": true,
    "tipo": "fuerza",
    "ayuda_entrenamiento": true
  },
  {
    "id": 2,
    "nombre": "Flexiones",
    "musculo": "pecho",
    "dificultad": "fácil",
    "serie": 3,
    "repeticiones": 10,
    "descanso": 30,
    "equipamiento": false,
    "tipo": "fuerza",
    "ayuda_entrenamiento": true
  }
]

GET – Por ID

Método: GET

URL: http://localhost:3000/api/ejercicios/2

Respuesta:

{
  "id": 2,
  "nombre": "Flexiones",
  "musculo": "pecho",
  "dificultad": "fácil",
  "serie": 3,
  "repeticiones": 10,
  "descanso": 30,
  "equipamiento": false,
  "tipo": "fuerza",
  "ayuda_entrenamiento": true
}

GET – Filtrar por query

Método: GET

URL: http://localhost:3000/api/ejercicios/filtro/?musculo=piernas&dificultad=media

Respuesta:

[
  {
    "id": 1,
    "nombre": "Sentadillas",
    "musculo": "piernas",
    "dificultad": "media",
    "serie": 4,
    "repeticiones": 12,
    "descanso": 60,
    "equipamiento": true,
    "tipo": "fuerza",
    "ayuda_entrenamiento": true
  }
]

POST – Crear un nuevo ejercicio

Método: POST

URL: http://localhost:3000/api/ejercicios/

Body → raw → JSON: (se puede crear ejercicios similares pero si o si se tiene que cambiar uno de estos datos : "nombre", "serie", "repeticiones", porque algunas veces se repite el nombre pero la series es distinta o se repiten las serie con otros datos)


{
  "nombre": "Dominadas",
  "musculo": "espalda",
  "dificultad": "difícil",
  "serie": 4,
  "repeticiones": 8,
  "descanso": 90,
  "equipamiento": true,
  "tipo": "fuerza",
  "ayuda_entrenamiento": true
}


Respuesta:

{
  "mensaje": "Ejercicio agregado correctamente",
  "creado": {
    "id": 3,
    "nombre": "Dominadas",
    "musculo": "espalda",
    "dificultad": "difícil",
    "serie": 4,
    "repeticiones": 8,
    "descanso": 90,
    "equipamiento": true,
    "tipo": "fuerza",
    "ayuda_entrenamiento": true
  }
}

PUT – Actualizar un ejercicio existente

Método: PUT

URL: http://localhost:3000/api/ejercicios/actualizar/3

Body → raw → JSON: 

{
  "serie": 5,
  "repeticiones": 10
}


Respuesta:

{
  "mensaje": "Ejercicio actualizado correctamente"
}

DELETE – Eliminar un ejercicio

Método: DELETE

URL: http://localhost:3000/api/ejercicios/eliminar/3

Respuesta:

{
  "mensaje": "Ejercicio eliminado"
}

**Conclusión**

Al trabajar en este proyecto aprendí:

La importancia de una estructura modular (Modelo, Vista, Controlador).

Cómo usar middlewares para validación y logging.

Cómo manejar actualización parcial de datos sin romper la integridad.

Buenas prácticas al trabajar con archivos JSON como base de datos simulada.