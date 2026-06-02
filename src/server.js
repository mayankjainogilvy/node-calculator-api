import express from 'express';
import { add, subtract, multiply, divide, modulo, power } from './calculator.js';

const app = express();
app.use(express.json());

const OPERATIONS = { add, subtract, multiply, divide, modulo, power };

function parseOperands(req) {
  const a = Number(req.body?.a);
  const b = Number(req.body?.b);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    const err = new Error('Operands `a` and `b` must be finite numbers');
    err.status = 400;
    throw err;
  }
  return [a, b];
}

app.post('/calc/:op', (req, res, next) => {
  try {
    const op = OPERATIONS[req.params.op];
    if (!op) {
      return res.status(404).json({ error: `Unknown operation '${req.params.op}'` });
    }
    const [a, b] = parseOperands(req);
    res.json({ result: op(a, b) });
  } catch (err) {
    next(err);
  }
});

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use((err, _req, res, _next) => {
  res.status(err.status ?? 500).json({ error: err.message });
});

const PORT = process.env.PORT ?? 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Calculator API listening on :${PORT}`));
}

export default app;
