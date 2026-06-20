const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('responds with a greeting', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Jenkins CI/CD pipeline demo');
  });
});

describe('GET /health', () => {
  it('responds with status UP', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('UP');
  });
});
