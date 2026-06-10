import React, { useMemo, useState } from 'https://esm.sh/react@18.2.0';
import { createRoot } from 'https://esm.sh/react-dom@18.2.0/client';

const operations = [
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
    () => operations.find((item) => item.value === operation)?.label ?? operation,
    [operation],
  );

  function clearForm() {
    setA('');
    setB('');
    setOperation('add');
    setResult(null);
    setError('');
    setLoading(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setResult(null);

    if (a.trim() === '' || b.trim() === '') {
      setError('Please enter numbers for both operands before calculating.');
      return;
    }

    const parsedA = Number(a);
    const parsedB = Number(b);

    if (!Number.isFinite(parsedA) || !Number.isFinite(parsedB)) {
      setError('Both operands must be valid numbers.');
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
        throw new Error(data.error || 'The calculator API could not complete this request.');
      }

      setResult(data.result);
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong while contacting the calculator API.');
    } finally {
      setLoading(false);
    }
  }

  return React.createElement(
    'main',
    { className: 'app-shell' },
    React.createElement(
      'section',
      { className: 'calculator-card' },
      React.createElement('h1', null, 'Calculator UI'),
      React.createElement(
        'p',
        null,
        'Run calculations through the existing API endpoints from a simple browser interface.'
      ),
      React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement(
          'div',
          { className: 'field-grid' },
          React.createElement(
            'div',
            { className: 'field' },
            React.createElement('label', { htmlFor: 'operand-a' }, 'First number'),
            React.createElement('input', {
              id: 'operand-a',
              type: 'number',
              inputMode: 'decimal',
              step: 'any',
              value: a,
              onChange: (event) => setA(event.target.value),
              placeholder: 'e.g. 12',
              disabled: loading,
            })
          ),
          React.createElement(
            'div',
            { className: 'field' },
            React.createElement('label', { htmlFor: 'operand-b' }, 'Second number'),
            React.createElement('input', {
              id: 'operand-b',
              type: 'number',
              inputMode: 'decimal',
              step: 'any',
              value: b,
              onChange: (event) => setB(event.target.value),
              placeholder: 'e.g. 3',
              disabled: loading,
            })
          )
        ),
        React.createElement(
          'div',
          { className: 'field' },
          React.createElement('label', { htmlFor: 'operation' }, 'Operation'),
          React.createElement(
            'select',
            {
              id: 'operation',
              value: operation,
              onChange: (event) => setOperation(event.target.value),
              disabled: loading,
            },
            operations.map((item) =>
              React.createElement('option', { key: item.value, value: item.value }, item.label)
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'button-row' },
          React.createElement(
            'button',
            { type: 'submit', disabled: loading },
            loading ? 'Calculating…' : 'Calculate'
          ),
          React.createElement(
            'button',
            { type: 'button', onClick: clearForm, disabled: loading },
            'Clear'
          )
        )
      ),
      loading &&
        React.createElement(
          'div',
          { className: 'status loading', role: 'status' },
          'Submitting request to the calculator API…'
        ),
      error &&
        React.createElement(
          'div',
          { className: 'status error', role: 'alert' },
          error
        ),
      result !== null && !error && !loading &&
        React.createElement(
          'div',
          { className: 'status success', role: 'status' },
          React.createElement('div', null, operationLabel),
          React.createElement('div', { className: 'result-value' }, `Result: ${result}`)
        ),
      React.createElement(
        'div',
        { className: 'helper-text' },
        'This UI sends POST requests to /calc/add, /calc/subtract, /calc/multiply, and /calc/divide on the same server.'
      )
    )
  );
}

createRoot(document.getElementById('root')).render(React.createElement(App));
