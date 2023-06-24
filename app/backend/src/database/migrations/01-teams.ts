import { DataTypes, Model, QueryInterface } from "sequelize";
import { Teams } from "../../Interfaces/Teams";

export default {
  up(QueryInterface: QueryInterface) {
    return QueryInterface.createTable<Model<Teams>>('teams', {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      teamName: {
        type: DataTypes.STRING,
        field: 'team_name',
        allowNull: false,
      }
    })
  },
  down(QueryInterface: QueryInterface) {
    return QueryInterface.dropTable('teams');
  }
}