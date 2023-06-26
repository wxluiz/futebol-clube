import * as jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'batatinha';

export default class JWT {
  static sign(payload: jwt.JwtPayload): string {
    return jwt.sign({ ...payload }, secret, { expiresIn: '7d', algorithm: 'HS256' });
  }

  static verify(token: string): jwt.JwtPayload | string {
    try {
      return jwt.verify(token, secret) as jwt.JwtPayload;
    } catch (error) {
      return 'Token must be a valid token';
    }
  }
}
