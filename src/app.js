const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const routerApi = require('./routes');
//const routerApi = require('./routes/persons.router');
//const router = require('./src/routes/persons.router');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Backen with NodeJS + Express + Sequelize(MySQL) is running!');
});

routerApi(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
