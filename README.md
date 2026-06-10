# node-calculator-api

A tiny Express REST API exposing four arithmetic operations. Built as a fixture
for testing PR review bots and GitHub App installation flows.

## Run

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser to use the calculator UI.
The frontend is served by the same Express app and sends real requests to the
existing calculator API endpoints.

You can also call the API directly:

```bash
curl -X POST http://localhost:3000/calc/add \
  -H 'content-type: application/json' \
  -d '{"a": 2, "b": 3}'
# => {"result": 5}
```

## Test

```bash
npm test
```

## Endpoints

| Method | Path           | Body                | Response             |
|--------|----------------|---------------------|----------------------|
| POST   | `/calc/add`    | `{ "a": n, "b": n }` | `{ "result": n }`    |
| POST   | `/calc/subtract` | same              | same                 |
| POST   | `/calc/multiply` | same              | same                 |
| POST   | `/calc/divide`   | same              | same (b ≠ 0)         |
| GET    | `/health`      | —                   | `{ "status": "ok" }` |
