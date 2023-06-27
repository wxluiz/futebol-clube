import * as bcrypt from 'bcryptjs';
import SequelizeUsers from '../database/models/SequelizeUsers';
import JWT from '../utils/jwt';

export default class UserService {
  constructor(private token = JWT) {}
  public login = async (email: string, pasword: string) => {
    const user = await SequelizeUsers.findOne({ where: { email } });

    if (!user) return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };

    const compare = await bcrypt.compare(pasword, user.password);

    if (!compare) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }

    const token = await this.token.sign({ id: user.id, role: user.role });

    return { status: 'SUCCESSFUL', data: { token } };
  };
}
