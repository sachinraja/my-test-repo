/**
 * Tests for data processing utilities
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  movingAverage,
  groupBy,
  normalize,
  calculateStatistics,
  exponentialSmoothing
} from './dataProcessing.js';

describe('Data Processing Utils', () => {
  describe('movingAverage', () => {
    it('should calculate moving average with window size 3', () => {
      const data = [1, 2, 3, 4, 5];
      const result = movingAverage(data, 3);
      assert.deepStrictEqual(result, [2, 3, 4]);
    });

    it('should calculate moving average with window size 2', () => {
      const data = [10, 20, 30, 40];
      const result = movingAverage(data, 2);
      assert.deepStrictEqual(result, [15, 25, 35]);
    });

    it('should throw error for invalid window size', () => {
      assert.throws(() => movingAverage([1, 2, 3], 0), /Invalid window size/);
      assert.throws(() => movingAverage([1, 2, 3], 5), /Invalid window size/);
      assert.throws(() => movingAverage([1, 2, 3], -1), /Invalid window size/);
    });

    it('should handle window size equal to array length', () => {
      const data = [1, 2, 3, 4];
      const result = movingAverage(data, 4);
      assert.deepStrictEqual(result, [2.5]);
    });
  });

  describe('groupBy', () => {
    it('should group objects by key function', () => {
      const data = [
        { id: 1, category: 'A' },
        { id: 2, category: 'B' },
        { id: 3, category: 'A' }
      ];
      const result = groupBy(data, item => item.category);
      
      assert.strictEqual(result.size, 2);
      assert.strictEqual(result.get('A').length, 2);
      assert.strictEqual(result.get('B').length, 1);
    });

    it('should group numbers by even/odd', () => {
      const data = [1, 2, 3, 4, 5, 6];
      const result = groupBy(data, num => num % 2 === 0 ? 'even' : 'odd');
      
      assert.deepStrictEqual(result.get('even'), [2, 4, 6]);
      assert.deepStrictEqual(result.get('odd'), [1, 3, 5]);
    });

    it('should handle empty array', () => {
      const result = groupBy([], item => item);
      assert.strictEqual(result.size, 0);
    });
  });

  describe('normalize', () => {
    it('should normalize data to 0-1 range', () => {
      const data = [10, 20, 30, 40, 50];
      const result = normalize(data);
      assert.deepStrictEqual(result, [0, 0.25, 0.5, 0.75, 1]);
    });

    it('should handle single value', () => {
      const data = [5];
      const result = normalize(data);
      assert.deepStrictEqual(result, [0]);
    });

    it('should handle all same values', () => {
      const data = [5, 5, 5, 5];
      const result = normalize(data);
      assert.deepStrictEqual(result, [0, 0, 0, 0]);
    });

    it('should handle empty array', () => {
      const result = normalize([]);
      assert.deepStrictEqual(result, []);
    });

    it('should handle negative numbers', () => {
      const data = [-10, 0, 10];
      const result = normalize(data);
      assert.deepStrictEqual(result, [0, 0.5, 1]);
    });
  });

  describe('calculateStatistics', () => {
    it('should calculate statistics for simple dataset', () => {
      const data = [1, 2, 3, 4, 5];
      const result = calculateStatistics(data);
      
      assert.strictEqual(result.mean, 3);
      assert.strictEqual(result.median, 3);
      assert.ok(Math.abs(result.stdDev - 1.4142) < 0.001);
      assert.strictEqual(result.variance, 2);
    });

    it('should calculate median for even-length array', () => {
      const data = [1, 2, 3, 4];
      const result = calculateStatistics(data);
      
      assert.strictEqual(result.median, 2.5);
    });

    it('should calculate median for odd-length array', () => {
      const data = [1, 2, 3, 4, 5];
      const result = calculateStatistics(data);
      
      assert.strictEqual(result.median, 3);
    });

    it('should handle single value', () => {
      const data = [42];
      const result = calculateStatistics(data);
      
      assert.strictEqual(result.mean, 42);
      assert.strictEqual(result.median, 42);
      assert.strictEqual(result.stdDev, 0);
      assert.strictEqual(result.variance, 0);
    });

    it('should throw error for empty dataset', () => {
      assert.throws(() => calculateStatistics([]), /Cannot calculate statistics for empty dataset/);
    });
  });

  describe('exponentialSmoothing', () => {
    it('should apply exponential smoothing with alpha=0.5', () => {
      const data = [10, 20, 30, 40];
      const result = exponentialSmoothing(data, 0.5);
      
      assert.strictEqual(result[0], 10);
      assert.strictEqual(result[1], 15); // 0.5*20 + 0.5*10
      assert.strictEqual(result[2], 22.5); // 0.5*30 + 0.5*15
      assert.strictEqual(result[3], 31.25); // 0.5*40 + 0.5*22.5
    });

    it('should apply exponential smoothing with alpha=0.3', () => {
      const data = [10, 15, 13];
      const result = exponentialSmoothing(data, 0.3);
      
      assert.strictEqual(result[0], 10);
      assert.ok(Math.abs(result[1] - 11.5) < 0.001); // 0.3*15 + 0.7*10
      assert.ok(Math.abs(result[2] - 11.95) < 0.001); // 0.3*13 + 0.7*11.5
    });

    it('should throw error for alpha <= 0', () => {
      assert.throws(() => exponentialSmoothing([1, 2, 3], 0), /Alpha must be between 0 and 1/);
      assert.throws(() => exponentialSmoothing([1, 2, 3], -0.5), /Alpha must be between 0 and 1/);
    });

    it('should throw error for alpha >= 1', () => {
      assert.throws(() => exponentialSmoothing([1, 2, 3], 1), /Alpha must be between 0 and 1/);
      assert.throws(() => exponentialSmoothing([1, 2, 3], 1.5), /Alpha must be between 0 and 1/);
    });

    it('should handle empty array', () => {
      const result = exponentialSmoothing([], 0.5);
      assert.deepStrictEqual(result, []);
    });
  });
});

