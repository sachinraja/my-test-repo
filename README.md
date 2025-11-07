# DataCurve Take-Home Test

A JavaScript project demonstrating complex operations, algorithms, and data structures.

## Features

- **Math Utilities**: Factorial, Fibonacci, Prime checking, GCD, Fast exponentiation
- **Data Processing**: Moving averages, normalization, statistics, exponential smoothing
- **Sorting Algorithms**: Merge sort, Quick sort, Heap sort
- **Graph Algorithms**: BFS, DFS, Dijkstra's shortest path, cycle detection
- **Data Structures**: Binary Search Tree, Priority Queue, Trie

## Installation

```bash
npm install
```

## Usage

Run the demo:

```bash
npm start
```

## Testing

This project uses Node.js built-in test runner (`node:test`).

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Project Structure

```
src/
├── algorithms/
│   ├── graph.js              # Graph data structure and algorithms
│   ├── graph.test.js         # Graph tests
│   ├── sorting.js            # Sorting algorithms
│   └── sorting.test.js       # Sorting tests
├── models/
│   ├── DataStructures.js     # Custom data structures (BST, PQ, Trie)
│   └── DataStructures.test.js # Data structure tests
├── utils/
│   ├── dataProcessing.js     # Data processing utilities
│   ├── dataProcessing.test.js # Data processing tests
│   ├── mathUtils.js          # Mathematical utilities
│   └── mathUtils.test.js     # Math utilities tests
└── index.js                  # Main entry point with demos
```

## Testing Coverage

All modules have comprehensive test coverage including:

- ✅ Math utilities (factorial, fibonacci, prime, gcd, power)
- ✅ Data processing (moving average, normalization, statistics, smoothing)
- ✅ Sorting algorithms (merge sort, quick sort, heap sort)
- ✅ Graph algorithms (BFS, DFS, Dijkstra, cycle detection)
- ✅ Data structures (Binary Search Tree, Priority Queue, Trie)

## Requirements

- Node.js 18+ (for native test runner support)

## License

MIT

