import { Matches } from '../Interfaces/Matches';
import Leaderboard from '../Interfaces/Leaderboard';
import SequelizeMatches from '../database/models/SequelizeMatches';
import SequelizeTeams from '../database/models/SequelizeTeams';

let initialPoints = {
  name: '',
  totalPoints: 0,
  totalGames: 0,
  totalVictories: 0,
  totalDraws: 0,
  totalLosses: 0,
  goalsFavor: 0,
  goalsOwn: 0,
  goalsBalance: 0,
  efficiency: '',
};

interface goals {
  homeTeamGoals: number,
  awayTeamGoals: number,
}

interface Id {
  homeTeamId: number
}

interface Team {
  id: number,
  teamName: string
}

let matchArray: Leaderboard[] = [];

export default class LeaderboarderService {
  public name = (name: string) => {
    initialPoints.name = name;
  };

  public matchResult = (goalsFavor: number, goalsOwn: number) => {
    if (goalsFavor > goalsOwn) {
      initialPoints.totalVictories += 1;
      initialPoints.totalPoints += 3;
    }

    if (goalsFavor === goalsOwn) {
      initialPoints.totalDraws += 1;
      initialPoints.totalPoints += 1;
    }

    if (goalsFavor < goalsOwn) {
      initialPoints.totalLosses += 1;
    }
  };

  public favor = (goalsFavor: number) => {
    initialPoints.goalsFavor += goalsFavor;
  };

  public own = (goalsOwn: number) => {
    initialPoints.goalsOwn += goalsOwn;
  };

  public total = () => {
    initialPoints.totalGames += 1;
  };

  public goalsBalance = (goalsFavor: number, goalsOwn: number) => {
    const diff = goalsFavor - goalsOwn;
    initialPoints.goalsBalance += diff;
  };

  public efficiency = (points: number, games: number) => {
    if (points !== 0 && games !== 0) {
      initialPoints.efficiency = ((points / (games * 3)) * 100).toFixed(2).toString();
    } else {
      initialPoints.efficiency = '0.00';
    }
  };

  public reset = () => {
    initialPoints = {
      name: '',
      totalPoints: 0,
      totalGames: 0,
      totalVictories: 0,
      totalDraws: 0,
      totalLosses: 0,
      goalsFavor: 0,
      goalsOwn: 0,
      goalsBalance: 0,
      efficiency: '',
    };
  };

  public teams = async () => {
    const allTeams = await SequelizeTeams.findAll();

    return allTeams;
  };

  public matches = async () => {
    const allMatches = await SequelizeMatches.findAll({ where: { inProgress: false } });

    return allMatches;
  };

  public sort = (leaderboards: Leaderboard[]) => {
    const order = leaderboards.sort((a, b) => {
      if (a.totalPoints !== b.totalPoints) {
        return b.totalPoints - a.totalPoints;
      }
      if (a.totalVictories !== b.totalVictories) {
        return b.totalVictories - a.totalVictories;
      }
      if (a.goalsBalance !== b.goalsBalance) {
        return b.goalsBalance - a.goalsBalance;
      }
      return b.goalsFavor - a.goalsFavor;
    });
    return order;
  };

  public getLeaders = (match: Matches[], team: Team) => {
    match.forEach((goals: goals) => {
      this.name(team.teamName);
      this.matchResult(goals.homeTeamGoals, goals.awayTeamGoals);
      this.favor(goals.homeTeamGoals);
      this.own(goals.awayTeamGoals);
      this.goalsBalance(goals.homeTeamGoals, goals.awayTeamGoals);
    });
  };

  public getLeaderboard = async () => {
    const allTeams = await this.teams();
    const allMatches = await this.matches();

    allTeams.forEach((team: Team) => {
      const match = allMatches.filter((teamId: Id) => teamId.homeTeamId === team.id);

      this.getLeaders(match, team);

      this.efficiency(initialPoints.totalPoints, match.length);
      initialPoints.totalGames = initialPoints
        .totalVictories + initialPoints.totalDraws + initialPoints.totalLosses;

      matchArray.push(initialPoints);

      this.reset();
    });
    const leader = this.sort(matchArray);
    matchArray = [];

    return { status: 'SUCCESSFUL', data: leader };
  };
}
