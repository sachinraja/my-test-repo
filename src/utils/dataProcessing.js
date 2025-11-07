/**
 * Data processing utilities for complex data transformations
 */

/**
 * Calculates moving average for a time series
 * @param {number[]} data - Array of data points
 * @param {number} windowSize - Size of the moving average window
 * @returns {number[]} Array of moving averages
 */
export function movingAverage(data, windowSize) {
  if (windowSize <= 0 || windowSize > data.length) {
    throw new Error("Invalid window size");
  }
  
  const result = [];
  for (let i = 0; i <= data.length - windowSize; i++) {
    const window = data.slice(i, i + windowSize);
    const avg = window.reduce((sum, val) => sum + val, 0) / windowSize;
    result.push(avg);
  }
  return result;
}

/**
 * Groups data points by a key function
 * @param {any[]} data - Array of data points
 * @param {Function} keyFn - Function to extract grouping key
 * @returns {Map} Map of grouped data
 */
export function groupBy(data, keyFn) {
  const groups = new Map();
  
  for (const item of data) {
    const key = keyFn(item);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(item);
  }
  
  return groups;
}

/**
 * Normalizes data to a 0-1 range
 * @param {number[]} data - Array of numbers to normalize
 * @returns {number[]} Normalized array
 */
export function normalize(data) {
  if (data.length === 0) return [];
  
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  
  if (range === 0) return data.map(() => 0);
  
  return data.map(value => (value - min) / range);
}

/**
 * Calculates statistical metrics for a dataset
 * @param {number[]} data - Array of numbers
 * @returns {{mean: number, median: number, stdDev: number, variance: number}} Object containing statistics
 */
export function calculateStatistics(data) {
  if (data.length === 0) {
    throw new Error("Cannot calculate statistics for empty dataset");
  }
  
  const mean = data.reduce((sum, val) => sum + val, 0) / data.length;
  
  const sorted = [...data].sort((a, b) => a - b);
  const median = sorted.length % 2 === 0
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];
  
  const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / data.length;
  const stdDev = Math.sqrt(variance);
  
  return { mean, median, stdDev, variance };
}

/**
 * Performs exponential smoothing on time series data
 * @param {number[]} data - Array of data points
 * @param {number} alpha - Smoothing factor (0 < alpha < 1)
 * @returns {number[]} Smoothed data array
 */
export function exponentialSmoothing(data, alpha) {
  if (alpha <= 0 || alpha >= 1) {
    throw new Error("Alpha must be between 0 and 1");
  }
  if (data.length === 0) return [];
  
  const result = [data[0]];
  for (let i = 1; i < data.length; i++) {
    result.push(alpha * data[i] + (1 - alpha) * result[i - 1]);
  }
  return result;
}

