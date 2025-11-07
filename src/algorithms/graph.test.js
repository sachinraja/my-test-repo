/**
 * Tests for graph algorithms
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { Graph } from './graph.js';

describe('Graph', () => {
  describe('addVertex and addEdge', () => {
    it('should add vertices and edges', () => {
      const graph = new Graph();
      graph.addVertex('A');
      graph.addVertex('B');
      graph.addEdge('A', 'B', 5);
      
      assert.ok(graph.adjacencyList.has('A'));
      assert.ok(graph.adjacencyList.has('B'));
    });

    it('should auto-create vertices when adding edges', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B', 5);
      
      assert.ok(graph.adjacencyList.has('A'));
      assert.ok(graph.adjacencyList.has('B'));
    });
  });

  describe('bfs', () => {
    it('should perform breadth-first search', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B');
      graph.addEdge('A', 'C');
      graph.addEdge('B', 'D');
      graph.addEdge('C', 'E');
      
      const result = graph.bfs('A');
      assert.deepStrictEqual(result, ['A', 'B', 'C', 'D', 'E']);
    });

    it('should return empty array for non-existent vertex', () => {
      const graph = new Graph();
      const result = graph.bfs('X');
      assert.deepStrictEqual(result, []);
    });

    it('should handle single vertex', () => {
      const graph = new Graph();
      graph.addVertex('A');
      const result = graph.bfs('A');
      assert.deepStrictEqual(result, ['A']);
    });

    it('should handle disconnected graphs', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B');
      graph.addVertex('C');
      
      const result = graph.bfs('A');
      assert.deepStrictEqual(result, ['A', 'B']);
    });
  });

  describe('dfs', () => {
    it('should perform depth-first search', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B');
      graph.addEdge('A', 'C');
      graph.addEdge('B', 'D');
      graph.addEdge('C', 'E');
      
      const result = graph.dfs('A');
      assert.ok(result.includes('A'));
      assert.ok(result.includes('B'));
      assert.ok(result.includes('C'));
      assert.ok(result.includes('D'));
      assert.ok(result.includes('E'));
      assert.strictEqual(result.length, 5);
    });

    it('should return empty array for non-existent vertex', () => {
      const graph = new Graph();
      const result = graph.dfs('X');
      assert.deepStrictEqual(result, []);
    });

    it('should handle single vertex', () => {
      const graph = new Graph();
      graph.addVertex('A');
      const result = graph.dfs('A');
      assert.deepStrictEqual(result, ['A']);
    });
  });

  describe('dijkstra', () => {
    it('should find shortest path', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B', 4);
      graph.addEdge('A', 'C', 2);
      graph.addEdge('B', 'D', 5);
      graph.addEdge('C', 'D', 1);
      graph.addEdge('C', 'E', 10);
      graph.addEdge('D', 'E', 3);
      
      const result = graph.dijkstra('A', 'E');
      assert.strictEqual(result.distance, 6);
      assert.deepStrictEqual(result.path, ['A', 'C', 'D', 'E']);
    });

    it('should handle direct path', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B', 5);
      
      const result = graph.dijkstra('A', 'B');
      assert.strictEqual(result.distance, 5);
      assert.deepStrictEqual(result.path, ['A', 'B']);
    });

    it('should return infinity for unreachable vertices', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B', 1);
      graph.addVertex('C');
      
      const result = graph.dijkstra('A', 'C');
      assert.strictEqual(result.distance, Infinity);
      assert.deepStrictEqual(result.path, []);
    });

    it('should return infinity for non-existent vertices', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B', 1);
      
      const result = graph.dijkstra('A', 'X');
      assert.strictEqual(result.distance, Infinity);
      assert.deepStrictEqual(result.path, []);
    });
  });

  describe('hasCycle', () => {
    it('should detect cycle in graph', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B');
      graph.addEdge('B', 'C');
      graph.addEdge('C', 'A');
      
      assert.strictEqual(graph.hasCycle(), true);
    });

    it('should return false for acyclic graph', () => {
      const graph = new Graph();
      graph.addEdge('A', 'B');
      graph.addEdge('B', 'C');
      graph.addEdge('A', 'D');
      
      assert.strictEqual(graph.hasCycle(), false);
    });

    it('should return false for empty graph', () => {
      const graph = new Graph();
      assert.strictEqual(graph.hasCycle(), false);
    });

    it('should return false for single vertex', () => {
      const graph = new Graph();
      graph.addVertex('A');
      assert.strictEqual(graph.hasCycle(), false);
    });

    it('should detect self-loop', () => {
      const graph = new Graph();
      graph.addEdge('A', 'A');
      
      assert.strictEqual(graph.hasCycle(), true);
    });
  });
});

