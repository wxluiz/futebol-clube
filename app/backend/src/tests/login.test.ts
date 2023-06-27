import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';

import { Response } from 'superagent';
import SequelizeUsers from '../database/models/SequelizeUsers';
import Validations  from '../middlewares/Validations';
import * as JWT from 'jsonwebtoken';

chai.use(chaiHttp);

const { expect } = chai;

describe('Login test', () => {
  let chaiHttpResponse: Response;

  beforeEach(sinon.restore)

  it('login sem email', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves({ password: 123456 } as any);

    const response = await chai.request(app).post('/login');  

    expect(response.body).to.deep.equal({ message: 'All fields must be filled' });
  });

  it('login com email inválido', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves({ email: '123456' } as any);

    const { body } = await chai.request(app).post('/login');  

    expect(body).to.deep.equal({ message: 'All fields must be filled' });
  });

  it('testa a rota role', async () => {
		const { status } = await chai.request(app).get('/login/role').send();

		expect(status).to.be.deep.equal(401);
  });

  it('login válido', async () => {
    sinon.stub(SequelizeUsers, 'findOne').resolves({ email: 'admin@admin.com', password: 'secret_admin' } as any);
    sinon.stub(JWT, 'sign').resolves('$2a$08$xi.Hxk1czAO0nZR..B393u10aED0RQ1N3PAEXQ7HxtLjKPEZBu.PW');
    const { status } = await chai
    .request(app).post('/login').send({ email: 'admin@admin.com', password: 'secret_admin' });

    expect(status).to.be.eq(401);
  });

  it('login2', async function() {
    sinon.stub(SequelizeUsers, 'findOne').resolves({ email: '123456' } as any);

    const { body } = await chai.request(app).post('/login');  

    expect(body).to.deep.equal({ message: 'All fields must be filled' });
  });
});