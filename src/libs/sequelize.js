//=============================================================================
// CONFIGURACIÓN DE SEQUELIZE (ORM)
//=============================================================================
// Este archivo establece la conexión con MySQL usando Sequelize ORM
// ORM = Object-Relational Mapping (Mapeo Objeto-Relacional)
// 
// ¿Qué es Sequelize?
// Es una librería que permite interactuar con bases de datos SQL usando
// objetos JavaScript en lugar de escribir SQL directamente
//
// VENTAJAS DE USAR SEQUELIZE:
// ✅ No necesitas escribir SQL manualmente
// ✅ Código más legible y mantenible
// ✅ Previene SQL Injection automáticamente
// ✅ Funciona con múltiples bases de datos (MySQL, PostgreSQL, SQLite, etc.)
// ✅ Manejo automático de relaciones entre tablas
//=============================================================================

const { Sequelize } = require("sequelize");

// Importa las configuraciones de conexión desde config.js
const { config } = require("../config/config");

// Importa la función que registra todos los modelos
const setupModels = require("../db/models");

//=============================================================================
// CREACIÓN DE LA INSTANCIA DE SEQUELIZE
//=============================================================================
/**
 * Crea una nueva conexión a la base de datos MySQL
 * 
 * PARÁMETROS:
 * @param {string} database - Nombre de la base de datos
 * @param {string} username - Usuario de MySQL
 * @param {string} password - Contraseña del usuario
 * @param {object} options - Opciones de configuración
 * 
 * EJEMPLO DE VALORES (desde .env):
 * database: 'persons_db'
 * username: 'root'
 * password: 'mi_password'
 * host: 'localhost'
 * port: 3306
 * dialect: 'mysql'
 */
const sequelize = new Sequelize(
  config.dbname,        // Nombre de la base de datos
  config.dbuser,        // Usuario de MySQL
  config.dbpassword,    // Contraseña
  { 
    host: config.dbhost,      // Servidor (localhost o IP remota)
    port: config.dbport,      // Puerto de MySQL (por defecto 3306)
    dialect: "mysql"          // Tipo de base de datos (mysql, postgres, etc.)
  }
);

//=============================================================================
// SINCRONIZACIÓN DE MODELOS CON LA BASE DE DATOS
//=============================================================================
/**
 * sequelize.sync()
 * 
 * Sincroniza los modelos definidos en código con las tablas de MySQL
 * Crea las tablas si no existen
 * 
 * MODOS DE SYNC:
 * 
 * sync() - Predeterminado:
 * - Crea las tablas si no existen
 * - NO modifica tablas existentes
 * 
 * sync({ force: true }) - PELIGROSO:
 * - Elimina todas las tablas existentes
 * - Las crea desde cero
 * - ⚠️ PIERDES TODOS LOS DATOS
 * - Útil solo en desarrollo
 * 
 * sync({ alter: true }) - Más seguro:
 * - Modifica la estructura de tablas existentes
 * - Agrega/elimina columnas según el modelo
 * - Mantiene los datos existentes
 * 
 * RECOMENDACIÓN PARA PRODUCCIÓN:
 * No uses sync() en producción. Usa migraciones en su lugar:
 * - Son más seguras
 * - Tienen control de versiones
 * - Permiten rollback
 * - Documentan cambios en la BD
 * 
 * Comando para migraciones:
 * npx sequelize-cli migration:generate --name create-persons
 */
sequelize.sync();

// MEJORA SUGERIDA:
// if (config.env === 'development') {
//   sequelize.sync({ alter: true });  // Solo en desarrollo
// }

//=============================================================================
// REGISTRO DE MODELOS
//=============================================================================
/**
 * Registra todos los modelos de la aplicación en Sequelize
 * 
 * Esta función (definida en db/models/index.js) hace dos cosas:
 * 1. Inicializa cada modelo con su esquema y configuración
 * 2. Hace que los modelos estén disponibles en: sequelize.models
 * 
 * Después de esto, puedes acceder a tus modelos así:
 * const { Person } = sequelize.models;
 * 
 * O usando destructuring (como en persons.service.js):
 * const { models } = require('../libs/sequelize');
 * await models.Person.findAll();
 */
setupModels(sequelize);

//=============================================================================
// EXPORTACIÓN
//=============================================================================
/**
 * Exporta la instancia de Sequelize para ser usada en toda la aplicación
 * 
 * USO EN OTROS ARCHIVOS:
 * const sequelize = require('./libs/sequelize');
 * const { models } = require('./libs/sequelize');
 * 
 * ACCESO A MODELOS:
 * await models.Person.create({ name: "Juan", ... });
 * await models.Person.findAll();
 * 
 * ACCESO A LA CONEXIÓN:
 * await sequelize.authenticate();  // Verifica conexión
 * await sequelize.close();         // Cierra conexión
 */
module.exports = sequelize;

//=============================================================================
// VERIFICACIÓN DE CONEXIÓN (OPCIONAL PERO RECOMENDADO)
//=============================================================================
/**
 * Puedes agregar esto para verificar que la conexión funciona:
 * 
 * sequelize.authenticate()
 *   .then(() => {
 *     console.log('✅ Conexión a MySQL establecida correctamente');
 *   })
 *   .catch(err => {
 *     console.error('❌ Error al conectar con MySQL:', err.message);
 *   });
 * 
 * BENEFICIOS:
 * - Detecta problemas de conexión al iniciar
 * - Muestra errores claros (credenciales incorrectas, BD no existe, etc.)
 * - Ayuda en el debugging
 */

//=============================================================================
// EJEMPLO DE OPERACIONES CON SEQUELIZE
//=============================================================================
// Una vez configurado, puedes hacer:
//
// const { models } = require('./libs/sequelize');
//
// // Crear
// await models.Person.create({ 
//   name: "Juan Pérez", 
//   address: "Av. Principal 123",
//   phone: 987654321 
// });
//
// // Leer
// const personas = await models.Person.findAll();
// const persona = await models.Person.findByPk(5);
//
// // Actualizar
// await models.Person.update(
//   { phone: 999888777 },
//   { where: { id: 5 } }
// );
//
// // Eliminar
// await models.Person.destroy({ where: { id: 5 } });
//=============================================================================

//=============================================================================
// TROUBLESHOOTING COMÚN
//=============================================================================
// Error: "ECONNREFUSED" o "Can't connect to MySQL server"
// Solución: Verifica que MySQL esté corriendo y las credenciales sean correctas
//
// Error: "Unknown database"
// Solución: Crea la base de datos manualmente: CREATE DATABASE persons_db;
//
// Error: "Access denied for user"
// Solución: Verifica usuario y contraseña en .env
//
// Error: "Table doesn't exist"
// Solución: Ejecuta sequelize.sync() o crea la tabla manualmente
//=============================================================================