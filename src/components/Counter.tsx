import React, { useState } from 'react';

interface CounterProps {
  initialValue?: number;
  step?: number;
}

export const Counter: React.FC<CounterProps> = ({ initialValue = 0, step = 1 }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + step);
  const decrement = () => setCount(prev => prev - step);
  const reset = () => setCount(initialValue);

  return (
    <div className="counter-container">
      <h3 className="counter-title">Interactive Counter</h3>
      <div className="counter-display">
        <span className="counter-value">{count}</span>
      </div>
      <div className="counter-controls">
        <button onClick={decrement} className="counter-btn decrement">
          -
        </button>
        <button onClick={reset} className="counter-btn reset">
          Reset
        </button>
        <button onClick={increment} className="counter-btn increment">
          +
        </button>
      </div>
    </div>
  );
};