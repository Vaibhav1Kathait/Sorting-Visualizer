export function BubbleSort(array) {
  const animation = [];
  const tempArray = [...array];
  const n = tempArray.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (tempArray[j] > tempArray[j + 1]) {
        [tempArray[j], tempArray[j + 1]] = [tempArray[j + 1], tempArray[j]];
        animation.push([j, j + 1, true]); 
      } else {
        animation.push([j, j + 1, false]); 
      }
    }
  }
  return animation;
}
