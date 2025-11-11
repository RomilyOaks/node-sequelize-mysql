//=============================================================================
// CONFIGURADOR DE MODELOS DE SEQUELIZE
//=============================================================================
// Este archivo es responsable de inicializar TODOS los modelos de la aplicación
// y registrarlos en Sequelize para que puedan ser utilizados
//
// FUNCIÓN PRINCIPAL:
// - Importa todos los modelos de la aplicación
// - Los inicializa con sus esquemas y configuraciones
// - Los hace disponibles en: sequelize.models
//
// FLUJO DE EJECUCIÓN:
// 1. sequelize.js importa este archivo
// 2. Llama a setupModels(sequelize)
// 3. Cada modelo se inicializa con su esquema
// 4. Los modelos quedan disponibles para usar en services
//=============================================================================

// Importa el modelo Person, su esquema y el nombre de tabla
const { Person, PersonSchema } = require('./persons.model');

// NOTA: PERSON_TABLE no se está usando aquí, puedes eliminarlo del import
// const { Person, PersonSchema, PERSON_TABLE} = require('./persons.model');

/**
 * FUNCIÓN SETUP DE MODELOS
 * 
 * Inicializa todos los modelos de Sequelize y los registra en la instancia
 * 
 * @param {Sequelize} sequelize - Instancia de Sequelize conectada a MySQL
 * 
 * PROCESO DE INICIALIZACIÓN:
 * 1. Para cada modelo, se llama a Model.init() con:
 *    - El esquema (estructura de columnas)
 *    - La configuración (nombre de tabla, timestamps, etc.)
 * 
 * 2. Después de init(), el modelo está listo para:
 *    - Crear registros: Person.create()
 *    - Consultar: Person.findAll()
 *    - Actualizar: Person.update()
 *    - Eliminar: Person.destroy()
 * 
 * EJEMPLO DE FLUJO COMPLETO:
 * sequelize.js → setupModels(sequelize) → Person.init() → models.Person disponible
 */
function setupModels(sequelize) {
  
  //===========================================================================
  // INICIALIZACIÓN DEL MODELO PERSON
  //===========================================================================
  /**
   * Person.init() hace dos cosas:
   * 
   * 1. Registra el esquema (PersonSchema):
   *    - Define columnas: id, name, address, phone
   *    - Tipos de datos: INTEGER, STRING
   *    - Validaciones: allowNull, primaryKey, etc.
   * 
   * 2. Aplica la configuración (Person.config(sequelize)):
   *    - Asigna la instancia de sequelize
   *    - Define nombre de tabla: "persons"
   *    - Habilita timestamps (createdAt, updatedAt)
   * 
   * RESULTADO:
   * El modelo Person queda disponible en: sequelize.models.Person
   * 
   * USO POSTERIOR EN SERVICES:
   * const { models } = require('../libs/sequelize');
   * await models.Person.findAll();
   */
  Person.init(PersonSchema, Person.config(sequelize));
  
  //===========================================================================
  // AGREGAR MÁS MODELOS AQUÍ
  //===========================================================================
  /**
   * A medida que tu aplicación crezca, agrega más modelos:
   * 
   * const { User, UserSchema } = require('./users.model');
   * User.init(UserSchema, User.config(sequelize));
   * 
   * const { Product, ProductSchema } = require('./products.model');
   * Product.init(ProductSchema, Product.config(sequelize));
   * 
   * const { Order, OrderSchema } = require('./orders.model');
   * Order.init(OrderSchema, Order.config(sequelize));
   */
  
  //===========================================================================
  // RELACIONES ENTRE MODELOS (Asociaciones)
  //===========================================================================
  /**
   * Si tuvieras relaciones entre modelos, las definirías aquí:
   * 
   * EJEMPLO 1: Una persona tiene muchos pedidos (One-to-Many)
   * Person.hasMany(Order, { foreignKey: 'personId', as: 'orders' });
   * Order.belongsTo(Person, { foreignKey: 'personId', as: 'person' });
   * 
   * USO:
   * const person = await Person.findByPk(1, { include: 'orders' });
   * // person.orders = [{ id: 1, total: 100 }, { id: 2, total: 200 }]
   * 
   * EJEMPLO 2: Usuarios y Roles (Many-to-Many)
   * User.belongsToMany(Role, { through: 'UserRoles' });
   * Role.belongsToMany(User, { through: 'UserRoles' });
   * 
   * TIPOS DE RELACIONES EN SEQUELIZE:
   * - hasOne():        1 a 1  (Una persona tiene un perfil)
   * - belongsTo():     N a 1  (Muchos pedidos pertenecen a una persona)
   * - hasMany():       1 a N  (Una persona tiene muchos pedidos)
   * - belongsToMany(): N a N  (Usuarios tienen muchos roles, y viceversa)
   */
}

//=============================================================================
// EXPORTACIÓN
//=============================================================================
/**
 * Se exporta la función para ser usada en sequelize.js
 * 
 * USO EN sequelize.js:
 * const setupModels = require('../db/models');
 * setupModels(sequelize);
 * 
 * DESPUÉS DE ESTO:
 * Todos los modelos están disponibles en: sequelize.models
 */
module.exports = setupModels;

//=============================================================================
// ESTRUCTURA RECOMENDADA DEL PROYECTO
//=============================================================================
// src/
// ├── db/
// │   └── models/
// │       ├── index.js           ← Este archivo (setup de todos los modelos)
// │       ├── persons.model.js   ← Modelo de personas
// │       ├── users.model.js     ← Modelo de usuarios (futuro)
// │       └── products.model.js  ← Modelo de productos (futuro)
// ├── services/
// │   ├── persons.service.js     ← Lógica de negocio de personas
// │   ├── users.service.js       ← Lógica de usuarios (futuro)
// │   └── products.service.js    ← Lógica de productos (futuro)
// └── controllers/
//     ├── persons.controller.js  ← Controlador HTTP de personas
//     ├── users.controller.js    ← Controlador de usuarios (futuro)
//     └── products.controller.js ← Controlador de productos (futuro)
//=============================================================================

//=============================================================================
// EJEMPLO DE MODELO ADICIONAL (PARA CUANDO CREZCAS)
//=============================================================================
// Archivo: users.model.js
//
// const { Model, DataTypes } = require('sequelize');
//
// const USER_TABLE = 'users';
//
// class User extends Model {
//   static config(sequelize) {
//     return {
//       sequelize,
//       tableName: USER_TABLE,
//       modelName: 'User',
//       timestamps: true,
//     };
//   }
// }
//
// const UserSchema = {
//   id: {
//     allowNull: false,
//     autoIncrement: true,
//     primaryKey: true,
//     type: DataTypes.INTEGER,
//   },
//   email: {
//     allowNull: false,
//     type: DataTypes.STRING,
//     unique: true,
//   },
//   password: {
//     allowNull: false,
//     type: DataTypes.STRING,
//   },
//   role: {
//     allowNull: false,
//     type: DataTypes.STRING,
//     defaultValue: 'user',
//   },
// };
//
// module.exports = { User, UserSchema };
//
// Luego en index.js:
// User.init(UserSchema, User.config(sequelize));
//=============================================================================

//=============================================================================
// MEJORA SUGERIDA: USAR MIGRACIONES
//=============================================================================
// En lugar de usar sequelize.sync(), es mejor usar migraciones:
//
// VENTAJAS DE MIGRACIONES:
// ✅ Control de versiones de la base de datos
// ✅ Historial de cambios
// ✅ Rollback (deshacer cambios)
// ✅ Colaboración en equipo más fácil
// ✅ Despliegue a producción más seguro
//
// COMANDOS ÚTILES:
// npx sequelize-cli init                          → Inicializa Sequelize CLI
// npx sequelize-cli migration:generate --name create-persons → Crea migración
// npx sequelize-cli db:migrate                    → Ejecuta migraciones
// npx sequelize-cli db:migrate:undo               → Revierte última migración
//
// EJEMPLO DE MIGRACIÓN:
// migrations/20240101-create-persons.js
//
// module.exports = {
//   up: async (queryInterface, Sequelize) => {
//     await queryInterface.createTable('persons', {
//       id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
//       name: { type: Sequelize.STRING, allowNull: false },
//       address: { type: Sequelize.STRING, allowNull: false },
//       phone: { type: Sequelize.INTEGER, allowNull: true },
//       createdAt: { type: Sequelize.DATE, allowNull: false },
//       updatedAt: { type: Sequelize.DATE, allowNull: false },
//     });
//   },
//   down: async (queryInterface, Sequelize) => {
//     await queryInterface.dropTable('persons');
//   }
// };
//=============================================================================