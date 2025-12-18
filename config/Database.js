// import { Sequelize } from 'sequelize';
import { Sequelize } from 'sequelize';

const db = new Sequelize('ifcsg', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

export default db;
