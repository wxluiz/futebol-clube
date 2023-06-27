import { NextFunction, Request, Response } from 'express';
import JWT from '../utils/jwt';

interface validToken {
  role: string
}

export default class Validations {
  static loginValidation(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields must be filled' });
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const isEmailValid = emailRegex.test(email);
    const isPasswordValid = password.length >= 6;

    if (!isEmailValid || !isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    next();
  }

  static tokenValidation(req: Request, res: Response, next: NextFunction) {
    const { authorization: token } = req.headers;

    if (!token) {
      return res.status(401).json({ message: 'Token not found' });
    }

    const verifyToken = JWT.verify(token);

    if (verifyToken === 'Token must be a valid token') {
      return res.status(401).json({ message: verifyToken });
    }

    const { role } = verifyToken as validToken;

    res.locals.data = { role };

    next();
  }
}
