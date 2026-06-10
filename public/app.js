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

  const selectedOperation = useMemo(
    () => OPERATIONS.find((item) => item.value === operation) ?? OPERATIONS[0],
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

    const first = Number(a);
    const second = Number(b);

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setError('Both inputs must be valid numbers.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/calc/${operation}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: first, b: second }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || 'The calculator API could not complete your request.');
        return;
      }

      if (typeof data.result !== 'number') {
        setError('The calculator API returned an unexpected response.');
        return;
      }

      setResult(data.result);
    } catch (_err) {
      setError('Unable to reach the calculator API. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return React.createElement(
    'main',
    { className: 'page-shell' },
    React.createElement('section', { className: 'calculator-card' }, [
      React.createElement('h1', { key: 'title' }, 'Calculator'),
      React.createElement(
        'p',
        { key: 'subtitle', className: 'subtitle' },
        'Use the browser UI to call the calculator API and see live results.'
      ),
      React.createElement(
        'form',
        { key: 'form', className: 'calculator-form', onSubmit: handleSubmit },
        [
          React.createElement('label', { key: 'label-a', className: 'field' }, [
            React.createElement('span', { key: 'text-a' }, 'First number'),
            React.createElement('input', {
              key: 'input-a',
              type: 'number',
              inputMode: 'decimal',
              step: 'any',
              value: a,
              onChange: (event) => setA(event.target.value),
              placeholder: 'e.g. 12.5',
              disabled: loading,
            }),
          ]),
          React.createElement('label', { key: 'label-b', className: 'field' }, [
            React.createElement('span', { key: 'text-b' }, 'Second number'),
            React.createElement('input', {
              key: 'input-b',
              type: 'number',
              inputMode: 'decimal',
              step: 'any',
              value: b,
              onChange: (event) => setB(event.target.value),
              placeholder: 'e.g. 3',
              disabled: loading,
            }),
          ]),
          React.createElement('label', { key: 'label-op', className: 'field' }, [
            React.createElement('span', { key: 'text-op' }, 'Operation'),
            React.createElement(
              'select',
              {
                key: 'select-op',
                value: operation,
                onChange: (event) => setOperation(event.target.value),
                disabled: loading,
              },
              OPERATIONS.map((item) =>
                React.createElement(
                  'option',
                  { key: item.value, value: item.value },
                  item.label
                )
              )
            ),
          ]),
          React.createElement(
            'div',
            { key: 'button-row', className: 'button-row' },
            OPERATIONS.map((item) =>
              React.createElement(
                'button',
                {
                  key: item.value,
                  type: 'button',
                  className: item.value === operation ? 'secondary-button active' : 'secondary-button',
                  onClick: () => setOperation(item.value),
                  disabled: loading,
                },
                item.label
              )
            )
          ),
          React.createElement(
            'button',
            { key: 'submit', type: 'submit', className: 'primary-button', disabled: loading },
            loading ? 'Calculating…' : `Calculate ${selectedOperation.label}`
          ),
        ]
      ),
      loading
        ? React.createElement(
            'div',
            { key: 'loading', className: 'status loading', role: 'status', 'aria-live': 'polite' },
            'Sending request to the calculator API...'
          )
        : null,
      error
        ? React.createElement(
            'div',
            { key: 'error', className: 'status error', role: 'alert' },
            error
          )
        : null,
      result !== null
        ? React.createElement('div', { key: 'result', className: 'status result', 'aria-live': 'polite' }, [
            React.createElement('strong', { key: 'result-label' }, 'Result:'),
            React.createElement('span', { key: 'result-value' }, ` ${result}`),
          ])
        : null,
    ])
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
