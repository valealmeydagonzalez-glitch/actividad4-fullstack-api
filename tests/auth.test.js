const request = require('supertest');
const app = require('../server');

describe('Pruebas de Rutas Protegidas', () => {
  it('Debe rechazar el acceso a /api/productos sin token (401)', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.statusCode).toEqual(401);
  });
});