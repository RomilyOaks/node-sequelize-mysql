//=============================================================================
// CONFIGURADOR CENTRAL DE RUTAS
//=============================================================================
// Este archivo es el punto central donde se registran TODAS las rutas de la API
// Organiza las rutas por módulos/recursos y les asigna prefijos
//
// ARQUITECTURA DE RUTAS:
// app.js → routerApi() → /api/v1 → /persons → persons.router.js
//
// URL FINAL COMPLETA:
// http://localhost:3000/api/v1/persons
//                        └─────┬─────┘ └──┬──┘
//                          Prefijo    Recurso
//
// VENTAJAS de usar versionado (/api/v1):
// ✅ Permite mantener múltiples versiones de la API simultáneamente
// ✅ Los clientes antiguos siguen funcionando mientras migran a v2
// ✅ Cambios breaking sin afectar apps existentes
//=============================================================================

const express = require('express');

// Importa el router de personas (contiene todas las rutas de /persons)
const personsRouter = require('./persons.router');

/**
 * FUNCIÓN CONFIGURADORA DE RUTAS
 * 
 * Esta función recibe la instancia de Express (app) y configura todas
 * las rutas de la aplicación de forma organizada
 * 
 * @param {Object} app - Instancia de Express desde app.js
 * 
 * FLUJO DE EJECUCIÓN:
 * 1. Se crea un router maestro
 * 2. Se monta en /api/v1
 * 3. Se registran rutas específicas bajo ese prefijo
 * 
 * EJEMPLO DE URL RESULTANTE:
 * GET http://localhost:3000/api/v1/persons
 *                            └─┬─┘ └┬┘ └──┬──┘
 *                           Raíz  Ver Recurso
 */
function routerApi(app) {
  
  //===========================================================================
  // ROUTER MAESTRO
  //===========================================================================
  /**
   * Crea un router principal que actuará como contenedor
   * de todos los sub-routers de la aplicación
   * 
   * Ventaja: Agrupa todas las rutas bajo un prefijo común
   */
  const router = express.Router();
  
  //===========================================================================
  // MONTAJE DEL ROUTER MAESTRO CON VERSIONADO
  //===========================================================================
  /**
   * Monta el router maestro en el path /api/v1
   * 
   * VERSIONADO DE API:
   * - v1: Primera versión de la API (actual)
   * - v2: Futura versión con cambios breaking
   * - v3: etc.
   * 
   * EJEMPLO DE EVOLUCIÓN:
   * app.use('/api/v1', routerV1);  // Versión antigua (compatible)
   * app.use('/api/v2', routerV2);  // Nueva versión (mejoras)
   * 
   * Los clientes pueden elegir qué versión usar:
   * fetch('http://localhost:3000/api/v1/persons')  // Cliente antiguo
   * fetch('http://localhost:3000/api/v2/persons')  // Cliente nuevo
   */
  app.use('/api/v1', router);
  
  //===========================================================================
  // REGISTRO DE RECURSOS (Sub-routers)
  //===========================================================================
  /**
   * Registra el router de personas en /persons
   * 
   * URL COMPLETA: /api/v1/persons
   * 
   * Este router maneja todos los endpoints de personas:
   * - GET    /api/v1/persons       → Listar todas
   * - GET    /api/v1/persons/:id   → Obtener una
   * - POST   /api/v1/persons       → Crear nueva
   * - PUT    /api/v1/persons/:id   → Actualizar
   * - DELETE /api/v1/persons/:id   → Eliminar
   */
  router.use('/persons', personsRouter);
  
  //===========================================================================
  // AGREGAR MÁS RECURSOS AQUÍ
  //===========================================================================
  /**
   * A medida que tu aplicación crezca, agrega más recursos aquí:
   * 
   * const usersRouter = require('./users.router');
   * router.use('/users', usersRouter);
   * // URL: /api/v1/users
   * 
   * const productsRouter = require('./products.router');
   * router.use('/products', productsRouter);
   * // URL: /api/v1/products
   * 
   * const ordersRouter = require('./orders.router');
   * router.use('/orders', ordersRouter);
   * // URL: /api/v1/orders
   * 
   * ORGANIZACIÓN RECOMENDADA:
   * routes/
   * ├── index.js              ← Este archivo (configurador)
   * ├── persons.router.js     ← Rutas de personas
   * ├── users.router.js       ← Rutas de usuarios
   * ├── products.router.js    ← Rutas de productos
   * └── orders.router.js      ← Rutas de pedidos
   */
}

//=============================================================================
// EXPORTACIÓN
//=============================================================================
/**
 * Se exporta la función para ser usada en app.js
 * 
 * USO EN app.js:
 * const routerApi = require('./routes');
 * routerApi(app);  // Configura todas las rutas
 */
module.exports = routerApi;

//=============================================================================
// EJEMPLO DE ESTRUCTURA COMPLETA DE URLs
//=============================================================================
// Después de ejecutar routerApi(app), tendrás disponibles:
//
// BASE: http://localhost:3000
//
// └── /api/v1
//     └── /persons
//         ├── GET    /           → Listar todas las personas
//         ├── GET    /:id        → Obtener persona por ID
//         ├── POST   /           → Crear nueva persona
//         ├── PUT    /:id        → Actualizar persona
//         └── DELETE /:id        → Eliminar persona
//
// Futuras rutas (cuando las agregues):
//
// └── /api/v1
//     ├── /persons
//     ├── /users
//     ├── /products
//     └── /orders
//=============================================================================

//=============================================================================
// MEJORAS SUGERIDAS
//=============================================================================
// 1. RUTA DE SALUD (Health Check)
//    Útil para monitoreo y balanceadores de carga:
//    router.get('/health', (req, res) => {
//      res.json({ status: 'ok', timestamp: new Date() });
//    });
//
// 2. DOCUMENTACIÓN DE API
//    Agrega Swagger para documentación interactiva:
//    const swaggerUi = require('swagger-ui-express');
//    const swaggerDoc = require('../swagger.json');
//    app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
//
// 3. MIDDLEWARE DE AUTENTICACIÓN
//    Protege rutas específicas:
//    const authMiddleware = require('../middlewares/auth');
//    router.use('/admin', authMiddleware);
//
// 4. MANEJO DE RUTAS NO ENCONTRADAS
//    app.use('*', (req, res) => {
//      res.status(404).json({ error: 'Endpoint not found' });
//    });
//=============================================================================

//=============================================================================
// PATRÓN DE DISEÑO
//=============================================================================
// Este archivo implementa el patrón "Router Pattern" de Express
// Ventajas:
// ✅ Organización modular de rutas
// ✅ Fácil mantenimiento y escalabilidad
// ✅ Separación de responsabilidades
// ✅ Testing más sencillo
// ✅ Versionado de API simplificado
//=============================================================================