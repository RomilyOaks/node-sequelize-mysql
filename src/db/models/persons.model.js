//=============================================================================
// MODELO DE DATOS: PERSONA
//=============================================================================
// Este archivo define la estructura de la tabla "persons" en la base de datos
// Utiliza Sequelize ORM para mapear objetos JavaScript a tablas SQL
// Define:
// - La estructura de los campos (schema)
// - Los tipos de datos
// - Las validaciones
// - Las configuraciones del modelo
//=============================================================================

const { Model, DataTypes } = require("sequelize");

// Nombre de la tabla en la base de datos MySQL
const PERSON_TABLE = "persons";

//=============================================================================
// CLASE DEL MODELO
//=============================================================================
// Hereda de Model de Sequelize para obtener funcionalidades ORM como:
// - create(), findAll(), findByPk(), update(), destroy()
// - Validaciones automáticas
// - Relaciones entre tablas
class Person extends Model {
  /**
   * CONFIGURACIÓN DEL MODELO
   * 
   * Define cómo Sequelize debe interactuar con este modelo
   * 
   * @param {Object} sequelize - Instancia de Sequelize conectada a la BD
   * @returns {Object} Configuración del modelo
   */
  static config(sequelize) {
    return {
      sequelize,                    // Instancia de conexión a la BD
      tableName: PERSON_TABLE,      // Nombre de la tabla en MySQL
      modelName: "Person",          // Nombre del modelo para Sequelize
      timestamps: true,             // Crea automáticamente: createdAt, updatedAt
    };
  }
}

//=============================================================================
// ESQUEMA DE LA TABLA
//=============================================================================
// Define cada columna de la tabla con sus propiedades
const PersonSchema = {
  /**
   * ID - Clave primaria
   * Auto-incremental, generado automáticamente por MySQL
   */
  id: {
    allowNull: false,           // No puede ser NULL (requerido)
    autoIncrement: true,        // Se incrementa automáticamente: 1, 2, 3...
    primaryKey: true,           // Es la clave primaria de la tabla
    type: DataTypes.INTEGER,    // Tipo de dato: número entero
  },
  
  /**
   * NOMBRE - Nombre completo de la persona
   * Obligatorio, texto de longitud variable
   */
  name: {
    allowNull: false,           // Campo requerido
    type: DataTypes.STRING,     // VARCHAR(255) en MySQL
    field: "name",              // Nombre de la columna en la BD
  },
  
  /**
   * DIRECCIÓN - Domicilio de la persona
   * Obligatorio, texto de longitud variable
   */
  address: {
    allowNull: false,           // Campo requerido
    type: DataTypes.STRING,     // VARCHAR(255) en MySQL
    field: "address",
  },
  
  /**
   * TELÉFONO - Número de contacto
   * Opcional, número entero
   * 
   * NOTA: Considera cambiar a STRING si necesitas:
   * - Guardar el símbolo "+"
   * - Números internacionales
   * - Teléfonos con más de 10 dígitos
   */
  phone: {
    allowNull: true,            // Campo opcional (puede ser NULL)
    type: DataTypes.INTEGER,    // Número entero
    field: "phone",
  }
};

//=============================================================================
// EXPORTACIÓN
//=============================================================================
// Se exportan ambos para que puedan ser usados en:
// - PersonSchema: Para crear/modificar la tabla (migraciones)
// - Person: Para realizar operaciones CRUD en el código
module.exports = { PersonSchema, Person };

//=============================================================================
// EJEMPLO DE USO EN OTROS ARCHIVOS
//=============================================================================
// const { Person } = require('./models/persons.model');
// 
// Crear:
// await Person.create({ name: "Juan", address: "Av. 123", phone: 987654321 });
//
// Leer:
// await Person.findAll();              // Todas las personas
// await Person.findByPk(5);            // Persona con ID 5
//
// Actualizar:
// const person = await Person.findByPk(5);
// await person.update({ name: "Juan Carlos" });
//
// Eliminar:
// await person.destroy();
//=============================================================================