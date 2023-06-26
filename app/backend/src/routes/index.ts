import { Router } from 'express';
import teamsRouter from './teamsRoute';
import userRouter from './userRoute';

const router = Router();

router.use('/teams', teamsRouter);
router.use('/login', userRouter);

export default router;
