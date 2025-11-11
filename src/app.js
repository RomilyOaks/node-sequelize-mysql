//=============================================================================
// PUNTO DE ENTRADA DE LA APLICACIÓN
//=============================================================================
// Este es el archivo principal que inicia el servidor Express
// Configura los middlewares, rutas y pone el servidor a escuchar
//
// ORDEN DE EJECUCIÓN:
// 1. Cargar dependencias
// 2. Configurar middlewares
// 3. Definir rutas
// 4. Iniciar servidor
//=============================================================================

const express = require('express');     // Framework web para Node.js
const dotenv = require('dotenv');       // Carga variables de entorno desde .env
const cors = require('cors');           // Permite peticiones desde otros dominios

// Carga las variables de entorno al inicio
dotenv.config();

//=============================================================================
// INICIALIZACIÓN DE EXPRESS
//=============================================================================
const app = express();

// Puerto donde el servidor escuchará las peticiones
// Si existe la variable PORT en .env, la usa; sino, usa 3000
const PORT = process.env.PORT || 3000;

// Importa el configurador de rutas (aquí se registran todas las rutas)
const routerApi = require('./routes');

//=============================================================================
// MIDDLEWARES
//=============================================================================
// Los middlewares son funciones que procesan las peticiones antes de llegar
// a las rutas. Se ejecutan en el orden en que se definen.

/**
 * CORS (Cross-Origin Resource Sharing)
 * 
 * Permite que tu API sea accedida desde otros dominios
 * Sin esto, un frontend en http://localhost:4200 no podría
 * hacer peticiones a tu API en http://localhost:3000
 * 
 * Ejemplo de uso:
 * - Frontend en React/Angular/Vue puede consumir tu API
 * - Apps móviles pueden conectarse a tu API
 * 
 * PRODUCCIÓN: Restringe los orígenes permitidos:
 * app.use(cors({ origin: 'https://tu-frontend.com' }));
 */
app.use(cors());

/**
 * MIDDLEWARE PARA PARSEAR JSON
 * 
 * Convierte el body de las peticiones en objetos JavaScript
 * Sin esto, req.body sería undefined
 * 
 * Ejemplo de petición:
 * POST /api/persons
 * Body: { "name": "Juan", "address": "Av. 123" }
 * 
 * Con este middleware, en el controlador podrás acceder:
 * const { name, address } = req.body;
 */
app.use(express.json());

/**
 * MIDDLEWARE PARA PARSEAR URL-ENCODED
 * 
 * Procesa datos enviados desde formularios HTML tradicionales
 * 
 * Ejemplo de formulario:
 * <form method="POST" action="/api/persons">
 *   <input name="name" value="Juan">
 *   <input name="address" value="Av. 123">
 * </form>
 * 
 * extended: true permite objetos complejos anidados
 */
app.use(express.urlencoded({ extended: true }));

//=============================================================================
// RUTAS
//=============================================================================

/**
 * RUTA RAÍZ / HOME
 * 
 * Ruta de bienvenida que confirma que el servidor está funcionando
 * 
 * Acceso: GET http://localhost:3000/
 * 
 * Útil para:
 * - Verificar que el servidor está corriendo
 * - Health checks en producción
 * - Información básica de la API
 */
app.get('/', (req, res) => {
  res.send('Backend with NodeJS + Express + Sequelize(MySQL) is running!');
});

/**
 * CONFIGURACIÓN DE RUTAS DE LA API
 * 
 * Esta función (definida en routes/index.js) registra todas las rutas
 * de la aplicación con el prefijo /api
 * 
 * Ejemplo de rutas que se registran:
 * - GET    /api/persons       → Listar personas
 * - GET    /api/persons/:id   → Obtener persona por ID
 * - POST   /api/persons       → Crear persona
 * - PUT    /api/persons/:id   → Actualizar persona
 * - DELETE /api/persons/:id   → Eliminar persona
 * 
 * Si agregas más recursos (usuarios, productos, etc.), se registrarán aquí:
 * - /api/users
 * - /api/products
 * - etc.
 */
routerApi(app);

//=============================================================================
// INICIAR SERVIDOR
//=============================================================================
/**
 * Pone el servidor a escuchar en el puerto especificado
 * 
 * Una vez que esto se ejecuta, la aplicación estará lista para recibir
 * peticiones HTTP en: http://localhost:PORT
 * 
 * El callback muestra un mensaje en la consola confirmando que
 * el servidor está corriendo correctamente
 */
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API disponible en: http://localhost:${PORT}/api/persons`);
});

//=============================================================================
// MEJORAS SUGERIDAS
//=============================================================================
// 1. MANEJO DE ERRORES GLOBAL
//    Agregar un middleware de manejo de errores al final:
//    app.use((err, req, res, next) => {
//      console.error(err.stack);
//      res.status(500).json({ error: 'Something went wrong!' });
//    });
//
// 2. LOGGING
//    Usar morgan para registrar todas las peticiones:
//    const morgan = require('morgan');
//    app.use(morgan('dev'));
//
// 3. LÍMITE DE PETICIONES (Rate Limiting)
//    Evitar ataques de fuerza bruta:
//    const rateLimit = require('express-rate-limit');
//    const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
//    app.use('/api/', limiter);
//
// 4. HELMET (Seguridad)
//    Protege tu app configurando headers HTTP:
//    const helmet = require('helmet');
//    app.use(helmet());
//
// 5. VALIDACIÓN DE DATOS
//    Usar Joi o express-validator para validar datos de entrada
//
// 6. DOCUMENTACIÓN DE API
//    Integrar Swagger para documentación automática:
//    const swaggerUi = require('swagger-ui-express');
//=============================================================================