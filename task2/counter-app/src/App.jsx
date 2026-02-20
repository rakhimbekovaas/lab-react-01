import { useState } from 'react';
import './App.css';

function App() {
  // Состояние для счетчика
  const [count, setCount] = useState(0);

  // Функции увеличения и уменьшения
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="container">
      <h1>Counter App</h1>
      <p><em>React as View Layer Demo</em></p>
      
      <div className="counter-display">
        <h2>{count}</h2>
      </div>
      
      <div className="buttons">
        <button onClick={decrement} className="btn decrement">-</button>
        <button onClick={increment} className="btn increment">+</button>
      </div>

      <div className="info">
        <h3>How React Updates the View:</h3>
        <p>Current state: <strong>{count}</strong></p>
        <ol>
          <li>Click button calls increment() or decrement()</li>
          <li>setCount() updates the state</li>
          <li>React re-renders the component</li>
          <li>Virtual DOM compares changes</li>
          <li>Only the number in the DOM updates</li>
        </ol>
      </div>
    </div>
  );
}

export default App;