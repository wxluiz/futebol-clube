import { DataTypes, Model, QueryInterface } from "sequelize";
import { Users } from "../../Interfaces/Uers";

export default {
  up(QueryInterface: QueryInterface) {
    return QueryInterface.createTable<Model<Users>>('users', {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
      }, 
      role: {
        type: DataTypes.STRING,
        allowNull: false,
      }, 
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      }, 
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },   
    })
  },
  down(QueryInterface: QueryInterface) {
    return QueryInterface.dropTable('users')
  }
}