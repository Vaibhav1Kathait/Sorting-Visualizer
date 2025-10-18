import { useState } from 'react';
import './App.css';
import Visualizer from './control/Visualizer';
import Control from './control/Control';
import { BubbleSort } from './algorithm/BubbleSort';
import { MergeSort } from './algorithm/mergeSort';
import { QuickSort } from './algorithm/QuickSort';
import { InsertionSort } from './algorithm/InsertionSort';
import { SelectionSort } from './algorithm/SelectionSort';

function App() {
  // Array of objects: { value, color }
  const [array, setArray] = useState(
    Array.from({ length: 30 }, () => ({ value: Math.floor(Math.random() * 100) + 1, color: '#38bdf8' }))
  );
  const [selectedAlgo, setSelectedAlgo] = useState('Select Sorting Algorithm ▾');
  const [userInput, setUserInput] = useState('');
  const [speed, setSpeed] = useState(300);

  // Generate random array
  const handleNewArrayGenerate = () => {
    const newArray = Array.from({ length: 30 }, () => ({ value: Math.floor(Math.random() * 100) + 1, color: '#38bdf8' }));
    setArray(newArray);
    setSelectedAlgo('Select Sorting Algorithm ▾');
  };

  const handleUserArray = () => {
    const parsed = userInput
      .split(' ')
      .map(n => parseInt(n))
      .filter(n => !isNaN(n) && n <= 100);

    if (parsed.length === 0) return;

    setArray(parsed.map(n => ({ value: n, color: '#38bdf8' })));
    setSelectedAlgo('Select Sorting Algorithm ▾');
    setUserInput('');
  };

  // Handle sorting selection
  const handleSorting = algoName => {
    const sortType = algoName.toLowerCase().split(' ')[0];
    if (sortType === 'bubble') {
      const animations = BubbleSort(array.map(obj => obj.value));
      runBubbleAnimation(animations);
    } else if (sortType === 'merge') {
      const animations = MergeSort(array.map(obj => obj.value));
      runMergeAnimation(animations);
    } else if (sortType === 'quick') {
      const animations = QuickSort(array.map(obj => obj.value));
      runQuickAnimation(animations);
    } else if (sortType === 'insertion') {
      const animations = InsertionSort(array.map(obj => obj.value));
      runInsertionAnimation(animations);
    } else if (sortType === 'selection') {
      const animations = SelectionSort(array.map(obj => obj.value));
      runSelectionAnimation(animations);
   }
  }

  const runBubbleAnimation = animations => {
    let arr = [...array]; 

    animations.forEach(([i, j, swap], idx) => {
      setTimeout(() => {
        const newArr = arr.map((bar, k) => ({ ...bar, color: '#38bdf8' })); 

        // Highlight compared bars
        newArr[i].color = swap ? 'red' : 'yellow';
        newArr[j].color = swap ? 'red' : 'yellow';

        // Swap values if needed
        if (swap) {
          [newArr[i].value, newArr[j].value] = [newArr[j].value, newArr[i].value];
        }

        arr = newArr;
        setArray(newArr);

        // At the end, mark all bars green
        if (idx === animations.length - 1) {
          setTimeout(() => {
            setArray(arr.map(bar => ({ ...bar, color: 'green' })));
          }, speed);
        }
      }, idx * speed);
    });
  };

  // Merge Sort Animation
  const runMergeAnimation = animations => {
    let arr = [...array];

    animations.forEach((action, idx) => {
      setTimeout(() => {
        const newArr = arr.map((bar, k) => ({ ...bar, color: '#38bdf8' }));

        const [type, i, j] = action;

        if (type === 'compare') {
          newArr[i].color = 'yellow';
          newArr[j].color = 'yellow';
        } else if (type === 'overwrite') {
          newArr[i].value = j;
          newArr[i].color = 'red';
        }

        arr = newArr;
        setArray(newArr);

        // At end, mark sorted
        if (idx === animations.length - 1) {
          setTimeout(() => {
            setArray(arr.map(bar => ({ ...bar, color: 'green' })));
          }, speed);
        }
      }, idx * speed);
    });
  };

  const runQuickAnimation = animations => {
    let arr = [...array];

    animations.forEach((action, idx) => {
      setTimeout(() => {
        const newArr = arr.map((bar, k) => ({ ...bar, color: '#38bdf8' }));
        const [type, i, j] = action;

        if (type === 'compare') {
          newArr[i].color = 'yellow';
          newArr[j].color = 'yellow';
        } 
        else if (type === 'swap') {
          [newArr[i].value, newArr[j].value] = [newArr[j].value, newArr[i].value];
          newArr[i].color = 'red';
          newArr[j].color = 'red';
        }

        arr = newArr;
        setArray(newArr);
        if (idx === animations.length - 1) {
          setTimeout(() => {
            setArray(arr.map(bar => ({ ...bar, color: 'green' })));
          }, speed);
        }
      }, idx * speed);
    });
  };
  
  const runInsertionAnimation = animations => {
    let arr = [...array];

    animations.forEach((action, idx) => {
      setTimeout(() => {
        const newArr = arr.map(bar => ({ ...bar, color: '#38bdf8' }));
        const [type, i, value] = action;

        if (type === 'select') {
          newArr[i].color = 'orange'; // currently selected element
        } else if (type === 'compare') {
          newArr[i].color = 'yellow';
          newArr[value].color = 'yellow';
        } else if (type === 'overwrite') {
          newArr[i].value = value;
          newArr[i].color = 'red';
        } else if (type === 'insert') {
          newArr[i].value = value;
          newArr[i].color = 'limegreen';
        }

        arr = newArr;
        setArray(newArr);

      // Mark all green at the end
        if (idx === animations.length - 1) {
          setTimeout(() => {
            setArray(arr.map(bar => ({ ...bar, color: 'green' })));
          }, speed);
        }
      }, idx * speed);
    });
  };
  
  const runSelectionAnimation = animations => {
    let arr = [...array];

    animations.forEach((action, idx) => {
      setTimeout(() => {
        const newArr = arr.map(bar => ({ ...bar, color: '#38bdf8' }));
        const [type, i, j] = action;

        if (type === 'compare') {
          newArr[i].color = 'yellow';
          newArr[j].color = 'yellow';
        } else if (type === 'swap') {
          [newArr[i].value, newArr[j].value] = [newArr[j].value, newArr[i].value];
          newArr[i].color = 'red';
          newArr[j].color = 'red';
        }

        arr = newArr;
        setArray(newArr);
        
        if (idx === animations.length - 1) {
          setTimeout(() => {
            setArray(arr.map(bar => ({ ...bar, color: 'green' })));
          }, speed);
        }
      }, idx * speed);
    });
  };

  return (
    <div className="App">
      <h1>Sorting Visualizer</h1>
      <Control
        handleNewArrayGenerate={handleNewArrayGenerate}
        handleSorting={handleSorting}
        selectedAlgo={selectedAlgo}
        setSelectedAlgo={setSelectedAlgo}
        userInput={userInput}
        setUserInput={setUserInput}
        handleUserArray={handleUserArray}
        speed={speed}
        setSpeed={setSpeed}
      />
      <Visualizer array={array} />
    </div>
  );
}

export default App;
