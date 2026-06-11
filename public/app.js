const { useMemo, useState } = React;

const OPERATIONS = [
  { key: 'add', label: 'Add', symbol: '+' },
  { key: 'subtract', label: 'Subtract', symbol: '−' },
  { key: 'multiply', label: 'Multiply', symbol: '×' },
  { key: 'divide', label: 'Divide', symbol: '÷' },
];

function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedOperation = useMemo(
    () => OPERATIONS.find((item) => item.key === operation) ?? OPERATIONS[0],
    [operation]
  );

  async function handleCalculate(event) {
    event.preventDefault();
    setResult(null);
    setError('');

    if (a.trim() === '' || b.trim() === '') {
      setError('Please enter both numbers before calculating.');
      return;
    }

    const parsedA = Number(a);
    const parsedB = Number(b);

    if (!Number.isFinite(parsedA) || !Number.isFinite(parsedB)) {
      setError('Both inputs must be valid finite numbers.');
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
        throw new Error(data.error || 'The calculator API could not complete the request.');
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || 'Something went wrong while contacting the calculator API.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="calculator-page">
      <div className="calculator-card">
        <h1>Calculator</h1>
        <p>Use the browser UI to call the calculator API and view results instantly.</p>

        <form onSubmit={handleCalculate}>
          <div className="field-group">
            <div className="field">
              <label htmlFor="operand-a">First number</label>
              <input
                id="operand-a"
                type="number"
                inputMode="decimal"
                value={a}
                onChange={(event) => setA(event.target.value)}
                placeholder="e.g. 12"
                disabled={loading}
              />
            </div>

            <div className="field">
              <label htmlFor="operand-b">Second number</label>
              <input
                id="operand-b"
                type="number"
                inputMode="decimal"
                value={b}
                onChange={(event) => setB(event.target.value)}
                placeholder="e.g. 4"
                disabled={loading}
              />
            </div>
          </div>

          <fieldset className="operations" disabled={loading}>
            <legend>Select an operation</legend>
            <div className="operation-grid">
              {OPERATIONS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`operation-button ${item.key === operation ? 'selected' : ''}`}
                  onClick={() => setOperation(item.key)}
                >
                  {item.label} ({item.symbol})
                </button>
              ))}
            </div>
          </fieldset>

          <button className="calculate-button" type="submit" disabled={loading}>
            {loading ? 'Calculating…' : `Calculate ${selectedOperation.label}`}
          </button>
        </form>

        {loading && <div className="status loading">Waiting for the calculator API response…</div>}

        {result !== null && !loading && (
          <div className="status result">Result: {String(result)}</div>
        )}

        {error && !loading && <div className="status error">{error}</div>}
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
