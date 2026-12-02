import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

function parseOperands(a: unknown, b: unknown): [number, number] | undefined {
  if (typeof a !== 'string' || typeof b !== 'string' || a.trim() === '' || b.trim() === '') {
    return undefined;
  }

  const first = Number(a);
  const second = Number(b);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    return undefined;
  }

  return [first, second];
}

// TODO: Implement the add endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <sum of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands[0] + operands[1] });
});

// TODO: Implement the subtract endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a minus b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands[0] - operands[1] });
});

// TODO: Implement the multiply endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <product of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  return res.json({ result: operands[0] * operands[1] });
});

// TODO: Implement the divide endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a divided by b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
// - If `b` is 0, return 400: { error: 'Division by zero' }
app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req.query.a, req.query.b);
  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  if (operands[1] === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }

  return res.json({ result: operands[0] / operands[1] });
});
