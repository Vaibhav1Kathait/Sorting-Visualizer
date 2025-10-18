export function MergeSort(array) {
  const animations = [];
  if (array.length <= 1) return animations;

  const aux = array.slice();
  mergeSortHelper(array, 0, array.length - 1, aux, animations);
  return animations;
}

const mergeSortHelper = (mainArr, start, end, aux, animations) => {
  if (start >= end) return;
  const mid = Math.floor((start + end) / 2);
  mergeSortHelper(aux, start, mid, mainArr, animations);
  mergeSortHelper(aux, mid + 1, end, mainArr, animations);
  doMerge(mainArr, start, mid, end, aux, animations);
};

const doMerge = (mainArr, start, mid, end, aux, animations) => {
  let i = start;
  let j = mid + 1;
  let k = start;

  while (i <= mid && j <= end) {
    animations.push(['compare', i, j]);
    if (aux[i] <= aux[j]) {
      animations.push(['overwrite', k, aux[i]]);
      mainArr[k++] = aux[i++];
    } else {
      animations.push(['overwrite', k, aux[j]]);
      mainArr[k++] = aux[j++];
    }
  }

  while (i <= mid) {
    animations.push(['compare', i, i]);
    animations.push(['overwrite', k, aux[i]]);
    mainArr[k++] = aux[i++];
  }

  while (j <= end) {
    animations.push(['compare', j, j]);
    animations.push(['overwrite', k, aux[j]]);
    mainArr[k++] = aux[j++];
  }
};
