import { Request, Response } from 'express';
import mapStatusHTTP from '../utils/mapStatusHTTP';
import MatchesService from '../services/MatchesService';

export default class MatchesController {
  constructor(private matchesService = new MatchesService()) {}

  public getAll = async (req: Request, res: Response) => {
    const { inProgress } = req.query;

    if (inProgress === undefined) {
      const serviceResponse = await this.matchesService.getAll();

      return res.status(200).json(serviceResponse.data);
    }

    if (inProgress === 'true') {
      const serviceResponse = await this.matchesService.getInProgress(true);

      return res.status(200).json(serviceResponse.data);
    }

    if (inProgress === 'false') {
      const serviceResponse = await this.matchesService.getInProgress(false);

      return res.status(200).json(serviceResponse.data);
    }
  };

  public finishMatches = async (req: Request, res: Response) => {
    const { id } = req.params;

    const serviceResponse = await this.matchesService.finishMatches(+id);

    if (serviceResponse.status !== 'SUCCESSFUL') {
      return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
    }

    return res.status(200).json(serviceResponse.data);
  };

  public updateMatches = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { homeTeamGoals, awayTeamGoals } = req.body;

    const serviceResponse = await this.matchesService
      .updateMatches(+id, +homeTeamGoals, +awayTeamGoals);

    return res.status(200).json(serviceResponse.data);
  };

  public createMatches = async (req: Request, res: Response) => {
    const {
      homeTeamId,
      awayTeamId,
      homeTeamGoals,
      awayTeamGoals,
    } = req.body;

    const serviceResponse = await this.matchesService.createMatches(
      homeTeamId,
      awayTeamId,
      homeTeamGoals,
      awayTeamGoals,
    );

    if (serviceResponse.status !== 'SUCCESSFUL') {
      return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
    }

    return res.status(201).json(serviceResponse.data);
  };
}
