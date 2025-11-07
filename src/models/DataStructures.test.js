/**
 * Tests for custom data structures
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { BinarySearchTree, PriorityQueue, Trie } from './DataStructures.js';

describe('Data Structures', () => {
  describe('BinarySearchTree', () => {
    it('should insert and search values', () => {
      const bst = new BinarySearchTree();
      bst.insert(5);
      bst.insert(3);
      bst.insert(7);
      
      assert.strictEqual(bst.search(5), true);
      assert.strictEqual(bst.search(3), true);
      assert.strictEqual(bst.search(7), true);
      assert.strictEqual(bst.search(10), false);
    });

    it('should perform in-order traversal', () => {
      const bst = new BinarySearchTree();
      [50, 30, 70, 20, 40, 60, 80].forEach(val => bst.insert(val));
      
      const result = bst.inOrder();
      assert.deepStrictEqual(result, [20, 30, 40, 50, 60, 70, 80]);
    });

    it('should calculate correct height', () => {
      const bst = new BinarySearchTree();
      assert.strictEqual(bst.height(), 0);
      
      bst.insert(5);
      assert.strictEqual(bst.height(), 1);
      
      bst.insert(3);
      bst.insert(7);
      assert.strictEqual(bst.height(), 2);
      
      bst.insert(1);
      assert.strictEqual(bst.height(), 3);
    });

    it('should handle duplicate values', () => {
      const bst = new BinarySearchTree();
      bst.insert(5);
      bst.insert(5);
      bst.insert(5);
      
      const result = bst.inOrder();
      assert.strictEqual(result.filter(v => v === 5).length, 3);
    });

    it('should handle empty tree', () => {
      const bst = new BinarySearchTree();
      assert.strictEqual(bst.search(5), false);
      assert.deepStrictEqual(bst.inOrder(), []);
      assert.strictEqual(bst.height(), 0);
    });
  });

  describe('PriorityQueue', () => {
    it('should enqueue and dequeue by priority', () => {
      const pq = new PriorityQueue();
      pq.enqueue('Low', 10);
      pq.enqueue('High', 1);
      pq.enqueue('Medium', 5);
      
      assert.strictEqual(pq.dequeue(), 'High');
      assert.strictEqual(pq.dequeue(), 'Medium');
      assert.strictEqual(pq.dequeue(), 'Low');
    });

    it('should peek at highest priority without removing', () => {
      const pq = new PriorityQueue();
      pq.enqueue('Low', 10);
      pq.enqueue('High', 1);
      
      assert.strictEqual(pq.peek(), 'High');
      assert.strictEqual(pq.size(), 2);
      assert.strictEqual(pq.dequeue(), 'High');
      assert.strictEqual(pq.size(), 1);
    });

    it('should return correct size', () => {
      const pq = new PriorityQueue();
      assert.strictEqual(pq.size(), 0);
      
      pq.enqueue('A', 1);
      assert.strictEqual(pq.size(), 1);
      
      pq.enqueue('B', 2);
      assert.strictEqual(pq.size(), 2);
      
      pq.dequeue();
      assert.strictEqual(pq.size(), 1);
    });

    it('should check if empty', () => {
      const pq = new PriorityQueue();
      assert.strictEqual(pq.isEmpty(), true);
      
      pq.enqueue('A', 1);
      assert.strictEqual(pq.isEmpty(), false);
      
      pq.dequeue();
      assert.strictEqual(pq.isEmpty(), true);
    });

    it('should return undefined when dequeuing empty queue', () => {
      const pq = new PriorityQueue();
      assert.strictEqual(pq.dequeue(), undefined);
    });

    it('should handle single element', () => {
      const pq = new PriorityQueue();
      pq.enqueue('Only', 1);
      assert.strictEqual(pq.dequeue(), 'Only');
      assert.strictEqual(pq.isEmpty(), true);
    });

    it('should handle same priorities', () => {
      const pq = new PriorityQueue();
      pq.enqueue('A', 1);
      pq.enqueue('B', 1);
      pq.enqueue('C', 1);
      
      const results = [pq.dequeue(), pq.dequeue(), pq.dequeue()];
      assert.ok(results.includes('A'));
      assert.ok(results.includes('B'));
      assert.ok(results.includes('C'));
    });
  });

  describe('Trie', () => {
    it('should insert and search words', () => {
      const trie = new Trie();
      trie.insert('apple');
      trie.insert('app');
      
      assert.strictEqual(trie.search('apple'), true);
      assert.strictEqual(trie.search('app'), true);
      assert.strictEqual(trie.search('appl'), false);
      assert.strictEqual(trie.search('banana'), false);
    });

    it('should check if prefix exists', () => {
      const trie = new Trie();
      trie.insert('apple');
      trie.insert('application');
      
      assert.strictEqual(trie.startsWith('app'), true);
      assert.strictEqual(trie.startsWith('appl'), true);
      assert.strictEqual(trie.startsWith('ban'), false);
    });

    it('should find words with prefix', () => {
      const trie = new Trie();
      trie.insert('apple');
      trie.insert('app');
      trie.insert('apricot');
      trie.insert('banana');
      
      const result = trie.findWordsWithPrefix('app');
      assert.strictEqual(result.length, 2);
      assert.ok(result.includes('apple'));
      assert.ok(result.includes('app'));
    });

    it('should return empty array for non-existent prefix', () => {
      const trie = new Trie();
      trie.insert('apple');
      
      const result = trie.findWordsWithPrefix('ban');
      assert.deepStrictEqual(result, []);
    });

    it('should handle empty trie', () => {
      const trie = new Trie();
      assert.strictEqual(trie.search('apple'), false);
      assert.strictEqual(trie.startsWith('app'), false);
      assert.deepStrictEqual(trie.findWordsWithPrefix('app'), []);
    });

    it('should distinguish between words and prefixes', () => {
      const trie = new Trie();
      trie.insert('apple');
      
      assert.strictEqual(trie.search('app'), false);
      assert.strictEqual(trie.startsWith('app'), true);
      assert.strictEqual(trie.search('apple'), true);
    });

    it('should handle single character words', () => {
      const trie = new Trie();
      trie.insert('a');
      trie.insert('i');
      
      assert.strictEqual(trie.search('a'), true);
      assert.strictEqual(trie.search('i'), true);
      assert.strictEqual(trie.search('b'), false);
    });

    it('should find all words with empty prefix', () => {
      const trie = new Trie();
      trie.insert('a');
      trie.insert('b');
      
      const result = trie.findWordsWithPrefix('');
      assert.strictEqual(result.length, 2);
    });
  });
});

