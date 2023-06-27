import SequelizeTeams from '../database/models/SequelizeTeams';
import SequelizeMatches from '../database/models/SequelizeMatches';

export default class MatchesService {
  public getAll = async () => {
    const allMatches = await SequelizeMatches.findAll({
      include: [
        { model: SequelizeTeams, as: 'homeTeam', attributes: ['teamName'] },
        { model: SequelizeTeams, as: 'awayTeam', attributes: ['teamName'] },
      ],
    });

    return { status: 'SUCCESSFUL', data: allMatches };
  };

  public getInProgress = async (inProgress: boolean) => {
    const InProgressMatches = await SequelizeMatches.findAll({
      where: { inProgress },
      include: [
        { model: SequelizeTeams, as: 'homeTeam', attributes: ['teamName'] },
        { model: SequelizeTeams, as: 'awayTeam', attributes: ['teamName'] },
      ],
    });

    return { status: 'SUCCESSFUL', data: InProgressMatches };
  };

  public finishMatches = async (id: number) => {
    const match = await SequelizeMatches.findByPk(id);

    if (!match) return { status: 'NOT_FOUND', data: { message: 'match not found' } };

    await SequelizeMatches.update({ inProgress: false }, { where: { id } });

    return { status: 'SUCCESSFUL', data: { message: 'Finished' } };
  };

  public updateMatches = async (id: number, homeTeamGoals: number, awayTeamGoals: number) => {
    const match = await SequelizeMatches
      .update({ homeTeamGoals, awayTeamGoals }, { where: { id } });

    return { status: 'SUCCESSFUL', data: match };
  };

  public createMatches = async (
    homeTeamId: number,
    awayTeamId: number,
    homeTeamGoals: number,
    awayTeamGoals: number,
  ) => {
    const homeTeam = await SequelizeMatches.findByPk(homeTeamId);
    const awayTeam = await SequelizeMatches.findByPk(awayTeamId);

    if (!homeTeam || !awayTeam) {
      return { status: 'NOT_FOUND', data: { message: 'There is no team with such id!' } };
    }

    if (homeTeamId === awayTeamId) {
      return { status: 'CONFLICT',
        data: { message: 'It is not possible to create a match with two equal teams' } };
    }

    const newMatch = await SequelizeMatches
      .create({ homeTeamId, awayTeamId, homeTeamGoals, awayTeamGoals, inProgress: true });

    return { status: 'SUCCESSFUL', data: newMatch };
  };
}
