/**
 * Main entry point demonstrating various complex operations
 */

import { factorial, fibonacciSequence, isPrime, gcd, fastPower } from './utils/mathUtils.js';
import { 
  movingAverage, 
  normalize, 
  calculateStatistics, 
  exponentialSmoothing 
} from './utils/dataProcessing.js';
import { mergeSort, quickSort, heapSort } from './algorithms/sorting.js';
import { Graph } from './algorithms/graph.js';
import { BinarySearchTree, PriorityQueue, Trie } from './models/DataStructures.js';

/**
 * Demonstrates mathematical operations
 */
function demonstrateMathOperations() {
  console.log('=== Mathematical Operations ===');
  console.log(`Factorial of 10: ${factorial(10)}`);
  console.log(`Fibonacci sequence (10 terms): ${fibonacciSequence(10)}`);
  console.log(`Is 17 prime? ${isPrime(17)}`);
  console.log(`GCD of 48 and 18: ${gcd(48, 18)}`);
  console.log(`2^10 using fast power: ${fastPower(2, 10)}`);
  console.log();
}

/**
 * Demonstrates data processing operations
 */
function demonstrateDataProcessing() {
  console.log('=== Data Processing ===');
  
  const timeSeries = [10, 15, 13, 17, 20, 18, 22, 25, 23, 28];
  console.log(`Original data: ${timeSeries}`);
  console.log(`Moving average (window=3): ${movingAverage(timeSeries, 3)}`);
  console.log(`Normalized data: ${normalize(timeSeries).map(n => n.toFixed(2))}`);
  
  const stats = calculateStatistics(timeSeries);
  console.log(`Statistics: Mean=${stats.mean.toFixed(2)}, Median=${stats.median}, StdDev=${stats.stdDev.toFixed(2)}`);
  
  console.log(`Exponential smoothing (α=0.3): ${exponentialSmoothing(timeSeries, 0.3).map(n => n.toFixed(2))}`);
  console.log();
}

/**
 * Demonstrates sorting algorithms
 */
function demonstrateSorting() {
  console.log('=== Sorting Algorithms ===');
  
  const unsorted = [64, 34, 25, 12, 22, 11, 90, 88, 45, 50];
  console.log(`Original array: ${unsorted}`);
  
  console.log(`Merge sort: ${mergeSort([...unsorted])}`);
  
  const quickSorted = [...unsorted];
  quickSort(quickSorted);
  console.log(`Quick sort: ${quickSorted}`);
  
  console.log(`Heap sort: ${heapSort([...unsorted])}`);
  console.log();
}

/**
 * Demonstrates graph algorithms
 */
function demonstrateGraphAlgorithms() {
  console.log('=== Graph Algorithms ===');
  
  const graph = new Graph();
  graph.addEdge('A', 'B', 4);
  graph.addEdge('A', 'C', 2);
  graph.addEdge('B', 'D', 5);
  graph.addEdge('C', 'D', 1);
  graph.addEdge('C', 'E', 10);
  graph.addEdge('D', 'E', 3);
  
  console.log(`BFS from A: ${graph.bfs('A')}`);
  console.log(`DFS from A: ${graph.dfs('A')}`);
  
  const shortestPath = graph.dijkstra('A', 'E');
  console.log(`Shortest path from A to E: ${shortestPath.path.join(' -> ')} (distance: ${shortestPath.distance})`);
  console.log(`Has cycle: ${graph.hasCycle()}`);
  console.log();
}

/**
 * Demonstrates custom data structures
 */
function demonstrateDataStructures() {
  console.log('=== Data Structures ===');
  
  // Binary Search Tree
  const bst = new BinarySearchTree();
  [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));
  console.log(`BST in-order traversal: ${bst.inOrder()}`);
  console.log(`Search for 40 in BST: ${bst.search(40)}`);
  console.log(`BST height: ${bst.height()}`);
  
  // Priority Queue
  const pq = new PriorityQueue();
  pq.enqueue('Low priority task', 10);
  pq.enqueue('High priority task', 1);
  pq.enqueue('Medium priority task', 5);
  console.log(`Priority queue dequeue order: ${pq.dequeue()}, ${pq.dequeue()}, ${pq.dequeue()}`);
  
  // Trie
  const trie = new Trie();
  ['apple', 'app', 'apricot', 'banana', 'band'].forEach(word => trie.insert(word));
  console.log(`Search 'app' in trie: ${trie.search('app')}`);
  console.log(`Words starting with 'app': ${trie.findWordsWithPrefix('app')}`);
  console.log(`Starts with 'ban': ${trie.startsWith('ban')}`);
  console.log();
}

/**
 * Main execution function
 */
function main() {
  console.log('🚀 JavaScript Complex Operations Demo\n');
  
  demonstrateMathOperations();
  demonstrateDataProcessing();
  demonstrateSorting();
  demonstrateGraphAlgorithms();
  demonstrateDataStructures();
  
  console.log('✅ All demonstrations completed!');
}

// Run the demo
main();

