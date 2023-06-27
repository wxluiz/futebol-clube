import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';

import { Response } from 'superagent';
import SequelizeTeams from '../database/models/SequelizeTeams';

chai.use(chaiHttp);

const { expect } = chai;

const allTeams = [
  {
    "id": 1,
    "teamName": "Avaí/Kindermann"
  },
  {
    "id": 2,
    "teamName": "Bahia"
  },
  {
    "id": 3,
    "teamName": "Botafogo"
  },
]

const team = {
"id": 1,
"teamName": "Avaí/Kindermann"
} 

describe('Team test', () => {
  let chaiHttpResponse: Response;

  it('Retorna todos os times', async () => {
    sinon.stub(SequelizeTeams, 'findAll').resolves(allTeams as any);

    const response = await chai.request(app).get('/teams');

    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal(allTeams);
  });

  it('Retorna o time pelo Id', async function() {
    sinon.stub(SequelizeTeams, 'findOne').resolves(team as any);

    const response = await chai.request(app).get('/teams/1');

    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal(team);
  });
});