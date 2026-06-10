# node-calculator-api

A tiny Express REST API exposing four arithmetic operations. Built as a fixture
for testing PR review bots and GitHub App installation flows.

## Run

```bash
npm install
npm start
```

Then open the browser UI at:

```text
http://localhost:3000/
```

You can also call the API directly:

```bash
curl -X POST http://localhost:3000/calc/add \
  -H 'content-type: application/json' \
  -d '{"a": 2, "b": 3}'
# => {"result": 5}
```

## Browser UI

The repo now includes a small React-based calculator frontend served by the same Express app at `/`.

End-to-end usage:

1. Start the server with `npm start`
2. Visit `http://localhost:3000/`
3. Enter a first number and second number
4. Choose an operation with the dropdown or quick-select buttons
5. Click **Calculate** to send a real `POST /calc/:op` request to the existing API
6. View the returned result or any validation / API error message in the UI

The UI handles:

- loading state while the API request is in flight
- invalid input before sending a request
- API errors such as division by zero
- unexpected failures such as network issues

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
