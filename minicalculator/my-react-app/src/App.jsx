import { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const [operation, setOperation] = useState('+');

  const handleCalculate = () => {
    if (num1 === '' || num2 === '') return;
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let res = '';

    switch (operation) {
      case '+':
        res = a + b;
        break;
      case '-':
        res = a - b;
        break;
      case '*':
        res = a * b;
        break;
      case '/':
        res = b === 0 ? 'Error (div by 0)' : a / b;
        break;
      default:
        res = '';
    }

    setResult(res);
  };

  const handleClear = () => {
    setNum1('');
    setNum2('');
    setResult('');
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <h1> Calculator</h1>
        
        <div className="input-section">
          <div className="input-group">
            <label>First Number:</label>
            <input 
              type="number" 
              value={num1} 
              onChange={(e) => setNum1(e.target.value)}
              placeholder="Enter first number"
            />
          </div>

          <div className="input-group">
            <label>Second Number:</label>
            <input 
              type="number" 
              value={num2} 
              onChange={(e) => setNum2(e.target.value)}
              placeholder="Enter second number"
            />
          </div>
        </div>

        <div className="buttons-section">
          <label style={{display: 'block', marginBottom: 8}}>Operation:</label>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            className="operation-select"
            style={{width: '100%', padding: 12, fontSize: '1rem', borderRadius: 8, marginBottom: 12}}
          >
            <option value="+">Addition (+)</option>
            <option value="-">Subtraction (-)</option>
            <option value="*">Multiplication (×)</option>
            <option value="/">Division (÷)</option>
          </select>

          <button className="btn btn-calc" onClick={handleCalculate} style={{width: '100%'}}>
            Calculate
          </button>
        </div>

        <div className="result-section">
          <h2>Result: <span className="result-value">{result}</span></h2>
        </div>

        <button className="btn btn-clear" onClick={handleClear}>
          Clear All
        </button>
      </div>
    </div>
  );
}

export default App;
