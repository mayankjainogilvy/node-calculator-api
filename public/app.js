const { useMemo, useState } = React;

const OPERATIONS = [
  { value: 'add', label: 'Add' },
  { value: 'subtract', label: 'Subtract' },
  { value: 'multiply', label: 'Multiply' },
  { value: 'divide', label: 'Divide' },
];

function CalculatorApp() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const operationLabel = useMemo(() => {
    return OPERATIONS.find((item) => item.value === operation)?.label ?? 'Calculate';
  }, [operation]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    const parsedA = Number(a);
    const parsedB = Number(b);

    if (a.trim() === '' || b.trim() === '') {
      setError('Please enter values for both numbers before calculating.');
      return;
    }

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

      if (typeof data.result !== 'number') {
        throw new Error('The calculator API returned an unexpected response.');
      }

      setResult(data.result);
    } catch (err) {
      setError(err.message || 'Unable to complete the calculation right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="calculator">
      <h1>Calculator</h1>
      <p className="subtitle">Perform calculations using the existing calculator API.</p>

      <form className="form-grid" onSubmit={handleSubmit}>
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

        <div>
          <span className="operation-group-label">Choose an operation</span>
          <div className="operation-buttons" role="group" aria-label="Calculator operations">
            {OPERATIONS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`operation-button ${operation === item.value ? 'active' : ''}`}
                onClick={() => setOperation(item.value)}
                disabled={loading}
                aria-pressed={operation === item.value}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="operation-select">Operation dropdown</label>
          <select
            id="operation-select"
            value={operation}
            onChange={(event) => setOperation(event.target.value)}
            disabled={loading}
          >
            {OPERATIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Calculating…' : `${operationLabel}`}
        </button>
      </form>

      {loading ? <div className="message loading">Sending request to calculator API…</div> : null}

      {error ? (
        <div className="message error" role="alert">
          {error}
        </div>
      ) : null}

      {result !== null ? (
        <div className="result-card" aria-live="polite">
          <span className="result-label">Result</span>
          <div className="result-value">{result}</div>
        </div>
      ) : null}
    </section>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CalculatorApp />);
