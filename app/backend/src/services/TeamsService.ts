import SequelizeTeams from '../database/models/SequelizeTeams';

export default class TeamsService {
  public getAll = async () => {
    const allTeams = await SequelizeTeams.findAll();
    return { status: 'SUCCESSFUL', data: allTeams };
  };

  public getById = async (id: number) => {
    const team = await SequelizeTeams.findByPk(id);

    if (!team) return { status: 'NOT_FOUND', data: { message: 'team not found' } };

    return { status: 'SUCCESSFUL', data: team };
  };
}
