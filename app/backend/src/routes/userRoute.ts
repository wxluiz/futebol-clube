import { Request, Response, Router } from 'express';
import UserController from '../controllers/UserController';
import Validations from '../middlewares/Validations';

const userController = new UserController();

const router = Router();

router.get(
  '/role',
  Validations.tokenValidation,
  (req: Request, res: Response) => userController.role(req, res),
);

router.post(
  '/',
  Validations.loginValidation,
  (req: Request, res: Response) => userController.login(req, res),
);

export default router;
