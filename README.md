# node-calculator-api

A tiny Express REST API exposing four arithmetic operations. Built as a fixture
for testing PR review bots and GitHub App installation flows.

The repo now also includes a browser-based React calculator UI served by the
same Express server. Open `http://localhost:3000/` to use it.

## Run

```bash
npm install
npm start
```

Then you can either use the browser UI at `http://localhost:3000/` or call the
API directly:

```bash
curl -X POST http://localhost:3000/calc/add \
  -H 'content-type: application/json' \
  -d '{"a": 2, "b": 3}'
# => {"result": 5}
```

The UI sends calculations to these existing API endpoints on the same server:

- `POST /calc/add`
- `POST /calc/subtract`
- `POST /calc/multiply`
- `POST /calc/divide`

## Test

```bash
npm test
```

## Endpoints

| Method | Path             | Body                  | Response             |
|--------|------------------|-----------------------|----------------------|
| POST   | `/calc/add`      | `{ "a": n, "b": n }` | `{ "result": n }`    |
| POST   | `/calc/subtract` | same                  | same                 |
| POST   | `/calc/multiply` | same                  | same                 |
| POST   | `/calc/divide`   | same                  | same (b ≠ 0)         |
| GET    | `/health`        | —                     | `{ "status": "ok" }` |
| GET    | `/`              | —                     | React calculator UI  |
