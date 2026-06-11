const { useMemo, useState } = React;

const OPERATIONS = [
  { value: 'add', label: 'Add (+)' },
  { value: 'subtract', label: 'Subtract (−)' },
  { value: 'multiply', label: 'Multiply (×)' },
  { value: 'divide', label: 'Divide (÷)' },
];

function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const operationLabel = useMemo(
    () => OPERATIONS.find((item) => item.value === operation)?.label ?? operation,
    [operation]
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    if (a.trim() === '' || b.trim() === '') {
      setError('Please enter values for both numbers before calculating.');
      return;
    }

    const parsedA = Number(a);
    const parsedB = Number(b);

    if (!Number.isFinite(parsedA) || !Number.isFinite(parsedB)) {
      setError('Both inputs must be valid numbers.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/calc/${operation}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ a: parsedA, b: parsedB }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || 'The calculator API returned an error. Please try again.');
        return;
      }

      if (!Object.prototype.hasOwnProperty.call(data, 'result')) {
        setError('The calculator API response did not include a result.');
        return;
      }

      setResult(data.result);
    } catch (_err) {
      setError('Unable to reach the calculator API. Please check that the server is running and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="card">
      <h1>Calculator</h1>
      <p>Use the browser UI to send real requests to the calculator API.</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="a">First number</label>
          <input
            id="a"
            type="number"
            inputMode="decimal"
            value={a}
            onChange={(event) => setA(event.target.value)}
            placeholder="e.g. 12"
          />
        </div>

        <div className="field">
          <label htmlFor="b">Second number</label>
          <input
            id="b"
            type="number"
            inputMode="decimal"
            value={b}
            onChange={(event) => setB(event.target.value)}
            placeholder="e.g. 3"
          />
        </div>

        <div className="field">
          <label htmlFor="operation">Operation</label>
          <select
            id="operation"
            value={operation}
            onChange={(event) => setOperation(event.target.value)}
          >
            {OPERATIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Calculating…' : 'Calculate'}
        </button>
      </form>

      {loading && <div className="status loading">Calling the calculator API…</div>}

      {result !== null && !loading && (
        <div className="status result" role="status">
          <strong>Result:</strong> {String(result)}
          <div>{operationLabel} completed successfully.</div>
        </div>
      )}

      {error && !loading && (
        <div className="status error" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
