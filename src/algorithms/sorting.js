/**
 * Advanced sorting algorithms
 */

/**
 * Performs merge sort on an array
 * @param {any[]} arr - Array to sort
 * @param {Function} [compareFn] - Optional comparison function
 * @returns {any[]} Sorted array
 */
export function mergeSort(arr, compareFn) {
  const compare = compareFn || ((a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid), compare);
  const right = mergeSort(arr.slice(mid), compare);
  
  return merge(left, right, compare);
}

function merge(left, right, compareFn) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    if (compareFn(left[i], right[j]) <= 0) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  return result.concat(left.slice(i)).concat(right.slice(j));
}

/**
 * Performs quick sort on an array in-place
 * @param {any[]} arr - Array to sort
 * @param {Function} [compareFn] - Optional comparison function
 */
export function quickSort(arr, compareFn) {
  const compare = compareFn || ((a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  
  quickSortHelper(arr, 0, arr.length - 1, compare);
}

function quickSortHelper(arr, low, high, compareFn) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high, compareFn);
    quickSortHelper(arr, low, pivotIndex - 1, compareFn);
    quickSortHelper(arr, pivotIndex + 1, high, compareFn);
  }
}

function partition(arr, low, high, compareFn) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (compareFn(arr[j], pivot) <= 0) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

/**
 * Performs heap sort on an array
 * @param {any[]} arr - Array to sort
 * @param {Function} [compareFn] - Optional comparison function
 * @returns {any[]} Sorted array
 */
export function heapSort(arr, compareFn) {
  const compare = compareFn || ((a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  
  const result = [...arr];
  const n = result.length;
  
  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(result, n, i, compare);
  }
  
  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [result[0], result[i]] = [result[i], result[0]];
    heapify(result, i, 0, compare);
  }
  
  return result;
}

function heapify(arr, n, i, compareFn) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;
  
  if (left < n && compareFn(arr[left], arr[largest]) > 0) {
    largest = left;
  }
  
  if (right < n && compareFn(arr[right], arr[largest]) > 0) {
    largest = right;
  }
  
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest, compareFn);
  }
}

