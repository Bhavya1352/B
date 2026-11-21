const request = require('supertest');
const { app } = require('../server');

describe('Security headers', () => {
  test('Strict-Transport-Security uses helmet 8 default max-age of one year', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.headers['strict-transport-security']).toBe(
      'max-age=31536000; includeSubDomains'
    );
  });
});
