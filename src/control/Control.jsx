import React, { useState, useRef, useEffect } from 'react';
import './Control.css';

function Control({
  handleNewArrayGenerate,
  handleSorting,
  selectedAlgo,
  setSelectedAlgo,
  userInput,
  setUserInput,
  handleUserArray,
  speed,
  setSpeed
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const algorithms = ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort'];

  useEffect(() => {
    const handleClickOutside = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAlgoSelect = algo => {
    setSelectedAlgo(algo + ' ▾');
    handleSorting(algo);
    setOpen(false);
  };

  return (
    <div className="control-container">
      <div className="input-container">
        <input
          type="text"
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          className="neumorphic-input"
          placeholder="Manual entry example : [5, 3, 8, 6, 2]"
        />
        <button className="neu-button" onClick={handleUserArray}>Set Array</button>
      </div>

      <button className="neu-button" onClick={handleNewArrayGenerate}>Generate New Array</button>

      <div className="dropdown" ref={dropdownRef}>
        <button className="neu-button" onClick={() => setOpen(prev => !prev)}>
          {selectedAlgo}
        </button>
        {open && (
          <ul className="dropdown-list">
            {algorithms.map(algo => (
              <li key={algo} onClick={() => handleAlgoSelect(algo)} className="dropdown-item">
                {algo}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="speed-control">
        <label>Speed: </label>
        <input
          type="range"
          min="50"
          max="1000"
          value={speed}
          onChange={e => setSpeed(Number(e.target.value))}
        />
        <span>{speed} ms</span>
      </div>
    </div>
  );
}

export default Control;
