import React from 'react';
import './Visualizer.css';

function Visualizer({ array }) {
  return (
    <div className="array-container">
      {array.map((bar, idx) => (
        <div key={idx} className="bar-container">
          <div
            className="array-bar"
            style={{ height: `${bar.value * 3}px`, backgroundColor: bar.color }}
          ></div>
          <div className="bar-value">{bar.value}</div>
        </div>
      ))}
    </div>
  );
}

export default Visualizer;
