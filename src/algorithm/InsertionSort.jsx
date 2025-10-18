export function InsertionSort(array) {
  const animations = [];
  const arr = [...array];

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    animations.push(['select', i]); // currently picked element

    while (j >= 0 && arr[j] > key) {
      animations.push(['compare', j, j + 1]);
      arr[j + 1] = arr[j];
      animations.push(['overwrite', j + 1, arr[j]]);
      j--;
    }

    arr[j + 1] = key;
    animations.push(['insert', j + 1, key]);
  }

  return animations;
}
