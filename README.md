# 📘 mi-api-estudiantes

API REST que administra estudiantes, incluyendo endpoints funcionales para consultar, agregar, actualizar y eliminar estudiantes.

Este proyecto implementa un servidor backend con Node.js y Express.js que gestiona un listado de estudiantes almacenados en memoria (array de objetos). Permite realizar operaciones CRUD (Create, Read, Update, Delete).

## Instalación
Clona el repositorio y ejecuta:
npm install

## Ejecución
Inicia el servidor con:
npm start

El servidor correrá en:
http://localhost:3000

## Endpoints disponibles
GET /students        → Obtener todos los estudiantes
GET /students/:id    → Obtener estudiante por ID
POST /students       → Agregar nuevo estudiante
PUT /students/:id    → Actualizar estudiante por ID
DELETE /students/:id → Eliminar estudiante por ID

## Archivos principales
index.js → servidor Express con endpoints CRUD
package.json → configuración del proyecto y dependencias
.gitignore → exclusión de node_modules y archivos sensibles
README.md → documentación del proyecto

## Entrega
El proyecto debe alojarse en un repositorio público de GitHub y compartirse en Moodle.
Ejemplo de URL:
https://github.com/jorgeadominguez/mi-api-estudiantes
