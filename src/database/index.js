import Sequelize from 'sequelize';
import config from '../config/database';

const models = [];

class Database {
  constructor() {
    this.connection = new Sequelize(config.development);
    models.forEach((model) => model.init(this.connection));
    models.forEach((model) => model.associate?.(this.connection.models));
  }
}

export default new Database();