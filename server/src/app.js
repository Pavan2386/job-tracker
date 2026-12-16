import express from 'express';
import cors from 'cors';
import routes from './routes.js';
import { notFound, errorHandler } from './errors.js';

const app = express();
app.use(cors(), express.json({ limit: '20kb' }));
app.use('/api/applications', routes);
app.use(notFound, errorHandler);
export default app;
