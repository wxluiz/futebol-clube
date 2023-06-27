import { Request, Response } from 'express';
import LeaderboarderService from '../services/LeaderboardService';

export default class LeaderboardController {
  constructor(private leaderboardService = new LeaderboarderService()) {}

  public getLeaderborder = async (req: Request, res: Response) => {
    const serviceResponse = await this.leaderboardService.getLeaderboard();
    res.status(200).json(serviceResponse.data);
  };
}
