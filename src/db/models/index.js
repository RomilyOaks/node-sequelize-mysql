const { Person, PersonSchema, PERSON_TABLE} = require('./persons.model');

function setupModels(sequelize) {
  Person.init(PersonSchema, Person.config(sequelize));
}
module.exports = setupModels;
