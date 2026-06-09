import React, { useMemo, useState } from 'https://esm.sh/react@18';
import { createRoot } from 'https://esm.sh/react-dom@18/client';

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

  const canSubmit = useMemo(() => a !== '' && b !== '' && !loading, [a, b, loading]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`/calc/${operation}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: Number(a), b: Number(b) }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Calculation failed');
      }

      setResult(payload.result);
    } catch (err) {
      setError(err.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setA('');
    setB('');
    setOperation('add');
    setResult(null);
    setError('');
    setLoading(false);
  }

  return (
    React.createElement('main', { className: 'app-shell' },
      React.createElement('section', { className: 'calculator-card' },
        React.createElement('h1', null, 'Calculator UI'),
        React.createElement('p', { className: 'subtitle' }, 'Perform calculations using the existing calculator API.'),
        React.createElement('form', { className: 'calculator-form', onSubmit: handleSubmit },
          React.createElement('label', { className: 'field' },
            React.createElement('span', null, 'First number'),
            React.createElement('input', {
              type: 'number',
              inputMode: 'decimal',
              value: a,
              onChange: (event) => setA(event.target.value),
              placeholder: 'Enter a number',
              required: true,
            })
          ),
          React.createElement('label', { className: 'field' },
            React.createElement('span', null, 'Operation'),
            React.createElement('select', {
              value: operation,
              onChange: (event) => setOperation(event.target.value),
            },
              ...OPERATIONS.map((option) => React.createElement('option', { key: option.value, value: option.value }, option.label))
            )
          ),
          React.createElement('label', { className: 'field' },
            React.createElement('span', null, 'Second number'),
            React.createElement('input', {
              type: 'number',
              inputMode: 'decimal',
              value: b,
              onChange: (event) => setB(event.target.value),
              placeholder: 'Enter a number',
              required: true,
            })
          ),
          React.createElement('div', { className: 'actions' },
            React.createElement('button', { type: 'submit', disabled: !canSubmit }, loading ? 'Calculating…' : 'Calculate'),
            React.createElement('button', { type: 'button', className: 'secondary', onClick: handleReset, disabled: loading }, 'Reset')
          )
        ),
        loading && React.createElement('p', { className: 'status loading', role: 'status' }, 'Calling calculator API...'),
        result !== null && !loading && React.createElement('div', { className: 'status result', role: 'status' },
          React.createElement('span', { className: 'status-label' }, 'Result'),
          React.createElement('strong', null, String(result))
        ),
        error && !loading && React.createElement('div', { className: 'status error', role: 'alert' },
          React.createElement('span', { className: 'status-label' }, 'Error'),
          React.createElement('strong', null, error)
        )
      )
    )
  );
}

createRoot(document.getElementById('root')).render(React.createElement(App));
