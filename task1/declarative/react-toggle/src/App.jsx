import { useState } from 'react';
import './App.css';

function App() {
  // Состояние (state) - React будет отслеживать это значение
  const [isHighlighted, setIsHighlighted] = useState(false);

  // Функция обработчик клика
  const toggleHighlight = () => {
    // Меняем состояние на противоположное
    setIsHighlighted(!isHighlighted);
  };

  return (
    <div className="container">
      <h1>Declarative Approach (React)</h1>
      <p><em>UI describes state, React updates DOM</em></p>
      
      <button 
        onClick={toggleHighlight}
        className="toggle-btn"
      >
        {isHighlighted ? 'Remove Highlight' : 'Add Highlight'}
      </button>
      
      {/* Класс параграфа зависит от состояния isHighlighted */}
      <p className={isHighlighted ? 'highlight' : ''}>
        This is a sample paragraph. Click the button to toggle the highlight effect.
        In this declarative approach, we only update state, and React handles the DOM updates.
      </p>

      {/* Дополнительная информация для наглядности */}
      <div className="info">
        <h3>How React works:</h3>
        <p>Current state: <strong>{isHighlighted ? 'true' : 'false'}</strong></p>
        <p>When you click the button, React:</p>
        <ol>
          <li>Updates the state with setIsHighlighted</li>
          <li>Re-renders the component</li>
          <li>Compares virtual DOM with real DOM</li>
          <li>Only updates the class name if changed</li>
        </ol>
      </div>
    </div>
  );
}

export default App;