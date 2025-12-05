☕ Prueba – Cafetería Nanacao
Testing automatizado con Jest + Supertest

Este proyecto corresponde a la Prueba de Testing Unitario de la Cafetería Nanacao.
El objetivo es validar las rutas de una API REST mediante Jest y Supertest, asegurando el correcto funcionamiento del sistema solicitado por Julieta Nanacao.

Los requerimientos fueron tomados del documento oficial:
📄 “Prueba - Cafetería Nanacao”

📁 Estructura del Proyecto
nanacao/
├─ index.js              # Servidor Express
├─ package.json
├─ .gitignore
├─ README.md
└─ tests/
   └─ cafes.spec.js      # Tests solicitados en la prueba

🚀 Tecnologías utilizadas

Node.js
Express
Jest
Supertest
Nodemon (modo desarrollo)

▶ Instalación del proyecto

Clona el repositorio e instala dependencias:
npm install

▶ Ejecutar el servidor
npm run dev

Servidor disponible en:
http://localhost:3000

🧪 Ejecutar los tests
npm test

Los tests validan:

✔ GET /cafes retorna status 200 y un arreglo con al menos un objeto
✔ DELETE /cafes/:id retorna 404 si el ID no existe
✔ POST /cafes agrega un nuevo café y retorna 201
✔ PUT /cafes/:id retorna 400 si el ID del parámetro ≠ ID del body

📌 Endpoints del servidor

➤ GET /cafes
Retorna todos los cafés disponibles.
Ejemplo de respuesta:
[
  { "id": 1, "nombre": "Latte" },
  { "id": 2, "nombre": "Capuccino" }
]

➤ DELETE /cafes/:id
Elimina un café por ID.
Si no existe, retorna:
{ "message": "No se encontró el café" }
Status: 404

➤ POST /cafes
Agrega un nuevo café.
Body esperado:
{
  "id": 10,
  "nombre": "Moka"
}
Status: 201 Created

➤ PUT /cafes/:id
Actualiza un café existente.
Debe cumplir la regla:
El ID del parámetro debe coincidir con el ID del body
Si no, retorna 400.

Ejemplo de error:
{ "message": "ID no coincide" }

🧩 Contenido de testing (cafes.spec.js)
Este archivo contiene los 4 tests obligatorios, exactamente como exige la prueba.

Se evalúan:
Status codes
Estructura del JSON
Comportamientos esperados frente a errores

Respuestas del servidor frente a operaciones CRUD

📦 Scripts disponibles en package.json
{
  "scripts": {
    "dev": "nodemon index.js",
    "test": "jest --runInBand"
  }
}

⭐ Conclusión

Este proyecto cumple al 100% todos los requisitos de la prueba Cafetería Nanacao, asegurando:
Calidad del código
Correcto comportamiento de la API
Testeo completo con Jest + Supertest
Estructura profesional para subir a GitHub






