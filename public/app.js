const { useMemo, useState } = React;

const OPERATIONS = [
  { value: 'add', label: 'Add', symbol: '+' },
  { value: 'subtract', label: 'Subtract', symbol: '−' },
  { value: 'multiply', label: 'Multiply', symbol: '×' },
  { value: 'divide', label: 'Divide', symbol: '÷' },
];

function CalculatorApp() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedOperation = useMemo(
    () => OPERATIONS.find((item) => item.value === operation) ?? OPERATIONS[0],
    [operation]
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    if (a.trim() === '' || b.trim() === '') {
      setError('Enter both numbers before calculating.');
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
        throw new Error(data.error || 'The calculator API returned an error.');
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || 'Unable to complete the calculation right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="calculator-card">
      <header>
        <p className="eyebrow">Calculator API UI</p>
        <h1>React Calculator</h1>
        <p className="subtle">Perform calculations through the live <code>/calc/:op</code> API.</p>
      </header>

      <form className="calculator-form" onSubmit={handleSubmit}>
        <label>
          <span>First number</span>
          <input
            type="number"
            inputMode="decimal"
            value={a}
            onChange={(event) => setA(event.target.value)}
            placeholder="e.g. 12"
          />
        </label>

        <label>
          <span>Operation</span>
          <select value={operation} onChange={(event) => setOperation(event.target.value)}>
            {OPERATIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Second number</span>
          <input
            type="number"
            inputMode="decimal"
            value={b}
            onChange={(event) => setB(event.target.value)}
            placeholder="e.g. 3"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Calculating…' : 'Calculate'}
        </button>
      </form>

      <div className="status-panel" aria-live="polite">
        <p className="expression">
          Current operation: <strong>{selectedOperation.label}</strong> ({selectedOperation.symbol})
        </p>

        {loading && <p className="info">Sending request to the calculator API…</p>}
        {result !== null && !loading && (
          <p className="result">
            Result: <strong>{result}</strong>
          </p>
        )}
        {error && !loading && <p className="error">{error}</p>}
      </div>
    </section>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CalculatorApp />);
