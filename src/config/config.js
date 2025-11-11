//=============================================================================
// CONFIGURACIÓN DE LA APLICACIÓN
//=============================================================================
// Este archivo centraliza todas las variables de configuración de la app
// Lee las variables de entorno (.env) y las expone de forma organizada
//
// VENTAJAS de centralizar la configuración:
// ✅ Único punto donde se definen las configuraciones
// ✅ Fácil de mantener y modificar
// ✅ Valores por defecto si no existen en .env
// ✅ Seguridad: credenciales nunca en el código
//=============================================================================

// Carga las variables de entorno desde el archivo .env
// IMPORTANTE: Debe ejecutarse al inicio antes de usar process.env
require('dotenv').config();

//=============================================================================
// OBJETO DE CONFIGURACIÓN
//=============================================================================
/**
 * Contiene todas las configuraciones necesarias para la aplicación
 * Se importa en otros archivos con: const { config } = require('./config')
 */
const config = {
  /**
   * ENTORNO DE EJECUCIÓN
   * Puede ser: 'development', 'production', 'test'
   * Útil para comportamientos diferentes según el entorno
   * 
   * Ejemplo en .env: NODE_ENV=production
   * Si no existe, usa 'dev' por defecto
   */
  env: process.env.NODE_ENV || 'dev',
  
  /**
   * PUERTO DEL SERVIDOR
   * Puerto donde se ejecutará el servidor Express
   * 
   * Ejemplo en .env: PORT=3000
   * Si no existe, usa puerto 3000 por defecto
   * 
   * NOTA: En producción (Heroku, Railway, etc.) el puerto es asignado
   * automáticamente por la plataforma
   */
  port: process.env.PORT || 3000,
  
  /**
   * USUARIO DE LA BASE DE DATOS
   * Usuario con permisos para conectarse a MySQL
   * 
   * Ejemplo en .env: DB_USER=root
   * 
   * SEGURIDAD: ⚠️ Nunca usar 'root' en producción
   * Crea un usuario específico con permisos limitados
   */
  dbuser: process.env.DB_USER,
  
  /**
   * CONTRASEÑA DE LA BASE DE DATOS
   * Contraseña del usuario de MySQL
   * 
   * Ejemplo en .env: DB_PASSWORD=mi_password_seguro
   * 
   * SEGURIDAD CRÍTICA:
   * ⚠️ NUNCA subir el archivo .env a Git
   * ⚠️ Usar contraseñas fuertes en producción
   * ⚠️ El .env debe estar en .gitignore
   */
  dbpassword: process.env.DB_PASSWORD,
  
  /**
   * NOMBRE DE LA BASE DE DATOS
   * Nombre de la base de datos en MySQL
   * 
   * Ejemplo en .env: DB_NAME=persons_db
   * 
   * TIP: Usa nombres diferentes para desarrollo y producción:
   * - Desarrollo: persons_dev
   * - Producción: persons_prod
   */
  dbname: process.env.DB_NAME,
  
  /**
   * HOST DE LA BASE DE DATOS
   * Dirección del servidor MySQL
   * 
   * Ejemplo en .env:
   * - Local: DB_HOST=localhost
   * - Remoto: DB_HOST=db.ejemplo.com
   * 
   * En desarrollo usualmente es 'localhost' o '127.0.0.1'
   * En producción será la URL del servidor de BD
   */
  dbhost: process.env.DB_HOST,
  
  /**
   * PUERTO DE LA BASE DE DATOS
   * Puerto donde MySQL está escuchando
   * 
   * Ejemplo en .env: DB_PORT=3306
   * 
   * Por defecto MySQL usa el puerto 3306
   * Solo necesitas cambiarlo si configuraste MySQL en otro puerto
   */
  dbport: process.env.DB_PORT
};

//=============================================================================
// EXPORTACIÓN
//=============================================================================
// Se exporta el objeto config para ser usado en toda la aplicación
// Ejemplo de uso en otros archivos:
// const { config } = require('./config/config');
// console.log(config.port); // 3000
module.exports = { config };

//=============================================================================
// EJEMPLO DE ARCHIVO .env
//=============================================================================
// Crea un archivo .env en la raíz de tu proyecto con este contenido:
//
// # Entorno
// NODE_ENV=development
//
// # Servidor
// PORT=3000
//
// # Base de datos
// DB_USER=root
// DB_PASSWORD=tu_password_aqui
// DB_NAME=persons_db
// DB_HOST=localhost
// DB_PORT=3306
//
// RECUERDA:
// ✅ El archivo .env debe estar en .gitignore
// ✅ Crea un .env.example con las variables pero sin valores reales
// ✅ Nunca subas credenciales a Git
//=============================================================================

//=============================================================================
// MEJORAS SUGERIDAS
//=============================================================================
// 1. Validar que todas las variables requeridas existan:
//    if (!config.dbuser) throw new Error('DB_USER is required');
//
// 2. Agregar más configuraciones según necesites:
//    - JWT_SECRET (para autenticación)
//    - API_URL (URLs de APIs externas)
//    - CORS_ORIGIN (dominios permitidos)
//
// 3. Usar diferentes archivos .env según el entorno:
//    - .env.development
//    - .env.production
//    - .env.test
//=============================================================================