//=============================================================================
// RUTAS DE PERSONAS
//=============================================================================
// Este archivo define todas las rutas (endpoints) disponibles para el
// recurso "persons". Las rutas conectan las URLs con los controladores.
//
// Arquitectura: Cliente → Ruta → Controlador → Servicio → Base de Datos
//
// Todas las rutas aquí definidas tendrán el prefijo: /api/persons
// (el prefijo se configura en el archivo index.js de routes)
//=============================================================================

const express = require("express");
const router = express.Router();

// Importa todas las funciones del controlador de personas
const personsController = require("../controllers/persons.controller");

//=============================================================================
// DEFINICIÓN DE ENDPOINTS
//=============================================================================

router
  /**
   * GET /api/persons
   * 
   * Obtiene la lista completa de todas las personas registradas
   * No requiere parámetros
   * 
   * Ejemplo de llamada:
   * fetch('http://localhost:3000/api/persons')
   */
  .get("/", personsController.get)
  
  /**
   * GET /api/persons/:id
   * 
   * Obtiene una persona específica por su ID
   * 
   * @param {number} id - ID de la persona (en la URL)
   * 
   * Ejemplo de llamada:
   * fetch('http://localhost:3000/api/persons/5')
   */
  .get("/:id", personsController.getById)
  
  /**
   * POST /api/persons
   * 
   * Crea una nueva persona en la base de datos
   * Requiere enviar los datos en el body de la petición
   * 
   * @body {string} name - Nombre de la persona (requerido)
   * @body {string} address - Dirección (requerido)
   * @body {number} phone - Teléfono (opcional)
   * 
   * Ejemplo de llamada con fetch:
   * fetch('http://localhost:3000/api/persons', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify({
   *     name: "María García",
   *     address: "Calle Luna 456",
   *     phone: 912345678
   *   })
   * })
   */
  .post("/", personsController.create)
  
  /**
   * PUT /api/persons/:id
   * 
   * Actualiza los datos de una persona existente
   * Permite actualización parcial (solo los campos enviados)
   * 
   * @param {number} id - ID de la persona a actualizar (en la URL)
   * @body {string} name - Nuevo nombre (opcional)
   * @body {string} address - Nueva dirección (opcional)
   * @body {number} phone - Nuevo teléfono (opcional)
   * 
   * Ejemplo de llamada:
   * fetch('http://localhost:3000/api/persons/5', {
   *   method: 'PUT',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify({ phone: 999888777 })
   * })
   */
  .put("/:id", personsController.update)
  
  /**
   * DELETE /api/persons/:id
   * 
   * Elimina permanentemente una persona de la base de datos
   * Esta operación no se puede deshacer
   * 
   * @param {number} id - ID de la persona a eliminar (en la URL)
   * 
   * Ejemplo de llamada:
   * fetch('http://localhost:3000/api/persons/5', {
   *   method: 'DELETE'
   * })
   */
  .delete("/:id", personsController._delete);

//=============================================================================
// EXPORTACIÓN DEL ROUTER
//=============================================================================
// Este router será importado y usado en el archivo routes/index.js
// donde se le asignará el prefijo /api/persons
module.exports = router;

//=============================================================================
// RESUMEN DE ENDPOINTS DISPONIBLES
//=============================================================================
// GET    /api/persons        → Listar todas las personas
// GET    /api/persons/:id    → Obtener una persona por ID
// POST   /api/persons        → Crear nueva persona
// PUT    /api/persons/:id    → Actualizar persona existente
// DELETE /api/persons/:id    → Eliminar persona
//=============================================================================