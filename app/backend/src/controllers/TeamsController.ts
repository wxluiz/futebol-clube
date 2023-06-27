import { Request, Response } from 'express';
import mapStatusHTTP from '../utils/mapStatusHTTP';
import TeamsService from '../services/TeamsService';

export default class TeamsController {
  constructor(private teamsService = new TeamsService()) {}

  public getAll = async (_req: Request, res: Response) => {
    const serviceResponse = await this.teamsService.getAll();
    return res.status(200).json(serviceResponse.data);
  };

  public getById = async (req: Request, res: Response) => {
    const { id } = req.params;

    const serviceResponse = await this.teamsService.getById(+id);

    if (serviceResponse.status !== 'SUCCESSFUL') {
      return res.status(mapStatusHTTP(serviceResponse.status)).json(serviceResponse.data);
    }

    return res.status(200).json(serviceResponse.data);
  };
}
