//=============================================================================
// CONTROLADOR DE PERSONAS
//=============================================================================
// Este archivo maneja las peticiones HTTP relacionadas con el recurso "persons"
// Los controladores son la capa intermedia entre las rutas y los servicios
// Su responsabilidad es:
// - Recibir las peticiones (req)
// - Llamar a los servicios correspondientes
// - Enviar las respuestas al cliente (res)
// - Manejar errores HTTP
//=============================================================================

const PersonService = require("../services/persons.service");

// Instancia única del servicio para todas las operaciones
const service = new PersonService();

/**
 * CREAR UNA NUEVA PERSONA
 * 
 * @route POST /api/persons
 * @param {Object} req.body - Datos de la persona a crear
 * @param {string} req.body.name - Nombre de la persona (requerido)
 * @param {string} req.body.address - Dirección (requerido)
 * @param {number} req.body.phone - Teléfono (opcional)
 * @returns {Object} 201 - Persona creada exitosamente
 * @returns {Object} 500 - Error del servidor
 * 
 * Ejemplo de body:
 * {
 *   "name": "Juan Pérez",
 *   "address": "Av. Principal 123",
 *   "phone": 987654321
 * }
 */
const create = async (req, res) => {
  try {
    // Delega la lógica de creación al servicio
    const response = await service.create(req.body);
    
    // Responde con código 201 (Created) y los datos creados
    res.status(201).json({ 
      success: true, 
      data: response 
    });
  } catch (error) {
    // Captura cualquier error y devuelve código 500 (Internal Server Error)
    res.status(500).send({ 
      success: false, 
      message: error.message 
    });
  }
};

/**
 * OBTENER TODAS LAS PERSONAS
 * 
 * @route GET /api/persons
 * @returns {Object} 200 - Lista de todas las personas
 * @returns {Object} 500 - Error del servidor
 * 
 * Respuesta ejemplo:
 * {
 *   "success": true,
 *   "data": [
 *     { "id": 1, "name": "Juan", "address": "...", "phone": 123 },
 *     { "id": 2, "name": "María", "address": "...", "phone": 456 }
 *   ]
 * }
 */
const get = async (req, res) => {
  try {
    // Obtiene todas las personas de la base de datos
    const response = await service.find();
    
    // Responde con código 200 (OK) y los datos
    res.status(200).json({ 
      success: true, 
      data: response 
    });
  } catch (error) {
    res.status(500).send({ 
      success: false, 
      message: error.message 
    });
  }
};

/**
 * OBTENER UNA PERSONA POR ID
 * 
 * @route GET /api/persons/:id
 * @param {number} req.params.id - ID de la persona a buscar
 * @returns {Object} 200 - Persona encontrada
 * @returns {Object} 500 - Error del servidor o persona no encontrada
 * 
 * Ejemplo: GET /api/persons/5
 */
const getById = async (req, res) => {
  try {
    // Extrae el ID de los parámetros de la URL
    const { id } = req.params;
    
    // Busca la persona por su ID
    const response = await service.findOne(id);
    
    res.status(200).json({ 
      success: true, 
      data: response 
    });
  } catch (error) {
    res.status(500).send({ 
      success: false, 
      message: error.message 
    });
  }
};

/**
 * ACTUALIZAR UNA PERSONA EXISTENTE
 * 
 * @route PUT /api/persons/:id
 * @param {number} req.params.id - ID de la persona a actualizar
 * @param {Object} req.body - Datos a actualizar (pueden ser parciales)
 * @returns {Object} 200 - Persona actualizada exitosamente
 * @returns {Object} 500 - Error del servidor o persona no encontrada
 * 
 * Ejemplo: PUT /api/persons/5
 * Body: { "name": "Juan Carlos", "phone": 999888777 }
 */
const update = async (req, res) => {
  try {
    // Extrae el ID de los parámetros de la URL
    const { id } = req.params;
    
    // Actualiza la persona con los nuevos datos
    const response = await service.update(id, req.body);
    
    res.status(200).json({ 
      success: true, 
      data: response 
    });
  } catch (error) {
    res.status(500).send({ 
      success: false, 
      message: error.message 
    });
  }
};

/**
 * ELIMINAR UNA PERSONA
 * 
 * @route DELETE /api/persons/:id
 * @param {number} req.params.id - ID de la persona a eliminar
 * @returns {Object} 200 - Persona eliminada exitosamente
 * @returns {Object} 500 - Error del servidor o persona no encontrada
 * 
 * Ejemplo: DELETE /api/persons/5
 */
const _delete = async (req, res) => {
  try {
    // Extrae el ID de los parámetros de la URL
    const { id } = req.params;
    
    // Elimina la persona de la base de datos
    const response = await service.delete(id);
    
    res.status(200).json({ 
      success: true, 
      data: response 
    });
  } catch (error) {
    res.status(500).send({ 
      success: false, 
      message: error.message 
    });
  }
};

//=============================================================================
// EXPORTACIÓN DE FUNCIONES
//=============================================================================
// Estas funciones son importadas por el archivo de rutas (persons.router.js)
// Se usa _delete en lugar de delete porque "delete" es una palabra reservada
module.exports = {
  create,
  get,
  getById,
  update,
  _delete,
};