//=============================================================================
// SERVICIO DE PERSONAS
//=============================================================================
// Esta es la capa de lógica de negocio de la aplicación
// Los servicios son responsables de:
// - Interactuar directamente con la base de datos a través de Sequelize
// - Implementar la lógica de negocio
// - Validar datos antes de guardarlos
// - Manejar errores específicos del dominio
//
// ARQUITECTURA DE CAPAS:
// Controlador (HTTP) → Servicio (Lógica) → Modelo (Base de Datos)
//
// VENTAJAS de usar servicios:
// - Reutilización: Puedes usar el mismo servicio desde diferentes controladores
// - Testeo: Más fácil hacer pruebas unitarias
// - Separación de responsabilidades: HTTP separado de lógica de negocio
//=============================================================================

// Importa todos los modelos de Sequelize (Person, y otros que puedas tener)
const { models } = require("../libs/sequelize");

/**
 * CLASE PERSONSSERVICE
 * 
 * Contiene toda la lógica de negocio relacionada con personas
 * Cada método corresponde a una operación CRUD
 */
class PersonsService {
  /**
   * CONSTRUCTOR
   * 
   * Se ejecuta al crear una nueva instancia: new PersonsService()
   * Aquí podrías inicializar variables, conexiones, etc.
   * Por ahora está vacío porque no necesitamos configuración inicial
   */
  constructor() {}

  /**
   * BUSCAR TODAS LAS PERSONAS
   * 
   * @returns {Promise<Array>} Array con todas las personas de la BD
   * 
   * Equivalente SQL: SELECT * FROM persons;
   * 
   * Ejemplo de uso:
   * const service = new PersonsService();
   * const personas = await service.find();
   * // personas = [{ id: 1, name: "Juan", ... }, { id: 2, ... }]
   */
  async find() {
    // findAll() es un método de Sequelize que obtiene todos los registros
    const res = await models.Person.findAll();
    return res;
  }

  /**
   * BUSCAR UNA PERSONA POR ID
   * 
   * @param {number|string} id - ID de la persona a buscar
   * @returns {Promise<Object|null>} Objeto persona o null si no existe
   * 
   * Equivalente SQL: SELECT * FROM persons WHERE id = ?;
   * 
   * Ejemplo de uso:
   * const persona = await service.findOne(5);
   * // persona = { id: 5, name: "María", address: "...", phone: 123 }
   * // o null si no existe
   */
  async findOne(id) {
    // findByPk() busca por Primary Key (clave primaria = id)
    const res = await models.Person.findByPk(id);
    return res;
  }

  /**
   * CREAR UNA NUEVA PERSONA
   * 
   * @param {Object} data - Datos de la persona a crear
   * @param {string} data.name - Nombre completo (requerido)
   * @param {string} data.address - Dirección (requerido)
   * @param {number} data.phone - Teléfono (opcional)
   * @returns {Promise<Object>} Objeto de la persona creada con su ID
   * 
   * Equivalente SQL: INSERT INTO persons (name, address, phone) VALUES (?, ?, ?);
   * 
   * Ejemplo de uso:
   * const nuevaPersona = await service.create({
   *   name: "Carlos Ruiz",
   *   address: "Jr. Los Pinos 789",
   *   phone: 987654321
   * });
   * // nuevaPersona = { id: 10, name: "Carlos Ruiz", ... }
   * 
   * MEJORA SUGERIDA:
   * Aquí podrías agregar validaciones adicionales como:
   * - Verificar que el teléfono tenga formato correcto
   * - Validar que el nombre no esté vacío
   * - Evitar duplicados
   */
  async create(data) {
    // create() inserta un nuevo registro en la base de datos
    // Sequelize valida automáticamente según el schema del modelo
    const res = await models.Person.create(data);
    return res;
  }

  /**
   * ACTUALIZAR UNA PERSONA EXISTENTE
   * 
   * @param {number|string} id - ID de la persona a actualizar
   * @param {Object} data - Datos a actualizar (pueden ser parciales)
   * @param {string} data.name - Nuevo nombre (opcional)
   * @param {string} data.address - Nueva dirección (opcional)
   * @param {number} data.phone - Nuevo teléfono (opcional)
   * @returns {Promise<Object>} Objeto de la persona actualizada
   * @throws {Error} Si la persona no existe
   * 
   * Equivalente SQL: UPDATE persons SET name=?, address=?, phone=? WHERE id=?;
   * 
   * Ejemplo de uso:
   * const actualizada = await service.update(5, { phone: 999888777 });
   * // Solo actualiza el teléfono, los demás campos quedan igual
   */
  async update(id, data) {
    // Primero busca la persona para verificar que existe
    const model = await this.findOne(id);
    
    // Si no existe, lanza un error que será capturado por el controlador
    if (!model) throw new Error("Person not found");

    // update() modifica solo los campos enviados en 'data'
    // Los demás campos permanecen sin cambios
    const res = await model.update(data);
    return res;
  }

  /**
   * ELIMINAR UNA PERSONA
   * 
   * @param {number|string} id - ID de la persona a eliminar
   * @returns {Promise<Object>} Confirmación de eliminación
   * @throws {Error} Si la persona no existe
   * 
   * Equivalente SQL: DELETE FROM persons WHERE id=?;
   * 
   * ADVERTENCIA: Esta operación es permanente e irreversible
   * 
   * Ejemplo de uso:
   * const resultado = await service.delete(5);
   * // resultado = { deleted: true }
   * 
   * MEJORA SUGERIDA:
   * Considera implementar "soft delete" (borrado lógico):
   * - En lugar de eliminar, marca un campo 'deleted_at'
   * - Permite recuperar registros eliminados si es necesario
   * - Mantiene integridad referencial con otras tablas
   */
  async delete(id) {
    // Primero busca la persona para verificar que existe
    const model = await this.findOne(id);
    
    // Si no existe, lanza un error
    if (!model) throw new Error("Person not found");

    // destroy() elimina permanentemente el registro de la BD
    await model.destroy();
    
    // Retorna confirmación de eliminación exitosa
    return { deleted: true };
  }
}

//=============================================================================
// EXPORTACIÓN
//=============================================================================
// Se exporta la clase para que pueda ser instanciada en los controladores
// Uso: const service = new PersonsService();
module.exports = PersonsService;

//=============================================================================
// PATRÓN DE DISEÑO UTILIZADO
//=============================================================================
// Este servicio sigue el patrón "Repository Pattern"
// Ventajas:
// ✅ Abstrae la lógica de acceso a datos
// ✅ Fácil de testear (puedes hacer mocks)
// ✅ Fácil de mantener y extender
// ✅ Si cambias de ORM (de Sequelize a otro), solo cambias este archivo
//=============================================================================