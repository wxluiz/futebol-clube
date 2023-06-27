import { Router } from 'express';
import teamsRouter from './teamsRoute';
import userRouter from './userRoute';
import matchesRouter from './matchesRoute';
import leaderboardRouter from './LeaderboardRoute';

const router = Router();

router.use('/teams', teamsRouter);
router.use('/login', userRouter);
router.use('/matches', matchesRouter);
router.use('/leaderboard', leaderboardRouter);

export default router;
