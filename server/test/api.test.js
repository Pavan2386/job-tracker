import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js';

const api = request(app);
const uri = process.env.MONGO_URI_TEST;

test('rejects missing fields', async () => {
  const res = await api.post('/api/applications').send({}).expect(400);
  assert.match(res.body.message, /Company is required/);
});
test('rejects unknown status', () =>
  api.post('/api/applications').send({ company: 'A', role: 'B', status: 'Nope' }).expect(400));
test('rejects invalid id', () => api.delete('/api/applications/123').expect(400));
test('rejects malformed JSON', () =>
  api.post('/api/applications').type('json').send('{bad').expect(400));
test('unknown route is 404', () => api.get('/nope').expect(404));

test('create, search, update, delete', { skip: !uri && 'set MONGO_URI_TEST' }, async () => {
  await mongoose.connect(uri);
  const { body } = await api.post('/api/applications')
    .send({ company: 'Test (Co)', role: 'Developer' }).expect(201);
  const found = await api.get('/api/applications').query({ q: '(co' }).expect(200);
  assert.ok(found.body.some((a) => a._id === body._id));
  const url = `/api/applications/${body._id}`;
  const updated = await api.patch(url).send({ status: 'Offer' }).expect(200);
  assert.equal(updated.body.status, 'Offer');
  await api.delete(url).expect(204);
  await api.delete(url).expect(404);
});
after(() => mongoose.disconnect());
