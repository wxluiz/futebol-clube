import { Router } from 'express';
import teamsRouter from './teamsRoute';
import userRouter from './userRoute';
import matchesRouter from './matchesRoute';

const router = Router();

router.use('/teams', teamsRouter);
router.use('/login', userRouter);
router.use('/matches', matchesRouter);

export default router;
