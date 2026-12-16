import { Router } from 'express';
import mongoose from 'mongoose';
import Application from './model.js';
import { HttpError } from './errors.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'appliedOn', 'notes'];
// Only accept known fields from the client.
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.param('id', (req, res, next, id) =>
  next(mongoose.isValidObjectId(id) ? undefined : new HttpError(400, 'Invalid id')));

router.get('/', async (req, res) => {
  const { status, q } = req.query;
  const filter = {};
  if (status) filter.status = String(status);
  if (q) {
    const match = new RegExp(escapeRegex(String(q)), 'i');
    filter.$or = [{ company: match }, { role: match }];
  }
  res.json(await Application.find(filter).sort({ appliedOn: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.patch('/:id', async (req, res) => {
  const doc = await Application.findById(req.params.id);
  if (!doc) throw new HttpError(404, 'Application not found');
  res.json(await doc.set(pick(req.body)).save());
});

router.delete('/:id', async (req, res) => {
  const doc = await Application.findByIdAndDelete(req.params.id);
  if (!doc) throw new HttpError(404, 'Application not found');
  res.status(204).end();
});

export default router;
