import { Request, Response, Router } from 'express';
import MatchesController from '../controllers/MatchesController';
import Validations from '../middlewares/Validations';

const matchesController = new MatchesController();

const router = Router();

router.get(
  '/',
  (req: Request, res: Response) => matchesController.getAll(req, res),
);

router.patch(
  '/:id',
  Validations.tokenValidation,
  (req: Request, res: Response) => matchesController.updateMatches(req, res),
);

router.patch(
  '/:id/finish',
  Validations.tokenValidation,
  (req: Request, res: Response) => matchesController.finishMatches(req, res),
);

router.post(
  '/',
  Validations.tokenValidation,
  (req: Request, res: Response) => matchesController.createMatches(req, res),
);

export default router;
