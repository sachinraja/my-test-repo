/**
 * Tests for sorting algorithms
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { mergeSort, quickSort, heapSort } from './sorting.js';

describe('Sorting Algorithms', () => {
  describe('mergeSort', () => {
    it('should sort an unsorted array', () => {
      const arr = [64, 34, 25, 12, 22, 11, 90];
      const result = mergeSort(arr);
      assert.deepStrictEqual(result, [11, 12, 22, 25, 34, 64, 90]);
    });

    it('should handle already sorted array', () => {
      const arr = [1, 2, 3, 4, 5];
      const result = mergeSort(arr);
      assert.deepStrictEqual(result, [1, 2, 3, 4, 5]);
    });

    it('should handle reverse sorted array', () => {
      const arr = [5, 4, 3, 2, 1];
      const result = mergeSort(arr);
      assert.deepStrictEqual(result, [1, 2, 3, 4, 5]);
    });

    it('should handle empty array', () => {
      const result = mergeSort([]);
      assert.deepStrictEqual(result, []);
    });

    it('should handle single element', () => {
      const result = mergeSort([42]);
      assert.deepStrictEqual(result, [42]);
    });

    it('should handle duplicates', () => {
      const arr = [3, 1, 3, 2, 1];
      const result = mergeSort(arr);
      assert.deepStrictEqual(result, [1, 1, 2, 3, 3]);
    });

    it('should work with custom compare function', () => {
      const arr = [1, 2, 3, 4, 5];
      const result = mergeSort(arr, (a, b) => b - a); // descending
      assert.deepStrictEqual(result, [5, 4, 3, 2, 1]);
    });
  });

  describe('quickSort', () => {
    it('should sort an unsorted array in-place', () => {
      const arr = [64, 34, 25, 12, 22, 11, 90];
      quickSort(arr);
      assert.deepStrictEqual(arr, [11, 12, 22, 25, 34, 64, 90]);
    });

    it('should handle already sorted array', () => {
      const arr = [1, 2, 3, 4, 5];
      quickSort(arr);
      assert.deepStrictEqual(arr, [1, 2, 3, 4, 5]);
    });

    it('should handle reverse sorted array', () => {
      const arr = [5, 4, 3, 2, 1];
      quickSort(arr);
      assert.deepStrictEqual(arr, [1, 2, 3, 4, 5]);
    });

    it('should handle empty array', () => {
      const arr = [];
      quickSort(arr);
      assert.deepStrictEqual(arr, []);
    });

    it('should handle single element', () => {
      const arr = [42];
      quickSort(arr);
      assert.deepStrictEqual(arr, [42]);
    });

    it('should handle duplicates', () => {
      const arr = [3, 1, 3, 2, 1];
      quickSort(arr);
      assert.deepStrictEqual(arr, [1, 1, 2, 3, 3]);
    });

    it('should work with custom compare function', () => {
      const arr = [1, 2, 3, 4, 5];
      quickSort(arr, (a, b) => b - a); // descending
      assert.deepStrictEqual(arr, [5, 4, 3, 2, 1]);
    });
  });

  describe('heapSort', () => {
    it('should sort an unsorted array', () => {
      const arr = [64, 34, 25, 12, 22, 11, 90];
      const result = heapSort(arr);
      assert.deepStrictEqual(result, [11, 12, 22, 25, 34, 64, 90]);
    });

    it('should handle already sorted array', () => {
      const arr = [1, 2, 3, 4, 5];
      const result = heapSort(arr);
      assert.deepStrictEqual(result, [1, 2, 3, 4, 5]);
    });

    it('should handle reverse sorted array', () => {
      const arr = [5, 4, 3, 2, 1];
      const result = heapSort(arr);
      assert.deepStrictEqual(result, [1, 2, 3, 4, 5]);
    });

    it('should handle empty array', () => {
      const result = heapSort([]);
      assert.deepStrictEqual(result, []);
    });

    it('should handle single element', () => {
      const result = heapSort([42]);
      assert.deepStrictEqual(result, [42]);
    });

    it('should handle duplicates', () => {
      const arr = [3, 1, 3, 2, 1];
      const result = heapSort(arr);
      assert.deepStrictEqual(result, [1, 1, 2, 3, 3]);
    });

    it('should work with custom compare function', () => {
      const arr = [1, 2, 3, 4, 5];
      const result = heapSort(arr, (a, b) => b - a); // descending
      assert.deepStrictEqual(result, [5, 4, 3, 2, 1]);
    });

    it('should not modify original array', () => {
      const arr = [3, 1, 2];
      const result = heapSort(arr);
      assert.deepStrictEqual(arr, [3, 1, 2]); // original unchanged
      assert.deepStrictEqual(result, [1, 2, 3]); // result sorted
    });
  });
});

