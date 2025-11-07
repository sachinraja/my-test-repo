/**
 * Custom data structures implementations
 */

/**
 * Binary Search Tree implementation
 */
export class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  
  /**
   * Inserts a value into the BST
   * @param {any} value - Value to insert
   */
  insert(value) {
    const newNode = new TreeNode(value);
    
    if (this.root === null) {
      this.root = newNode;
      return;
    }
    
    this.insertNode(this.root, newNode);
  }
  
  insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (node.left === null) {
        node.left = newNode;
      } else {
        this.insertNode(node.left, newNode);
      }
    } else {
      if (node.right === null) {
        node.right = newNode;
      } else {
        this.insertNode(node.right, newNode);
      }
    }
  }
  
  /**
   * Searches for a value in the BST
   * @param {any} value - Value to search for
   * @returns {boolean} True if found, false otherwise
   */
  search(value) {
    return this.searchNode(this.root, value);
  }
  
  searchNode(node, value) {
    if (node === null) return false;
    if (value === node.value) return true;
    
    if (value < node.value) {
      return this.searchNode(node.left, value);
    } else {
      return this.searchNode(node.right, value);
    }
  }
  
  /**
   * Performs in-order traversal
   * @returns {any[]} Array of values in order
   */
  inOrder() {
    const result = [];
    this.inOrderTraversal(this.root, result);
    return result;
  }
  
  inOrderTraversal(node, result) {
    if (node !== null) {
      this.inOrderTraversal(node.left, result);
      result.push(node.value);
      this.inOrderTraversal(node.right, result);
    }
  }
  
  /**
   * Gets the height of the tree
   * @returns {number} Height of the tree
   */
  height() {
    return this.getHeight(this.root);
  }
  
  getHeight(node) {
    if (node === null) return 0;
    return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }
}

class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

/**
 * Priority Queue implementation using min-heap
 */
export class PriorityQueue {
  constructor() {
    this.heap = [];
  }
  
  /**
   * Adds an element with priority
   * @param {any} value - Value to add
   * @param {number} priority - Priority (lower number = higher priority)
   */
  enqueue(value, priority) {
    this.heap.push({ value, priority });
    this.bubbleUp(this.heap.length - 1);
  }
  
  /**
   * Removes and returns the element with highest priority (lowest number)
   * @returns {any} The value with highest priority
   */
  dequeue() {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop().value;
    
    const result = this.heap[0].value;
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    
    return result;
  }
  
  /**
   * Returns the element with highest priority without removing it
   * @returns {any} The value with highest priority
   */
  peek() {
    return this.heap[0]?.value;
  }
  
  /**
   * Returns the size of the queue
   * @returns {number} Size of the queue
   */
  size() {
    return this.heap.length;
  }
  
  /**
   * Checks if the queue is empty
   * @returns {boolean} True if empty
   */
  isEmpty() {
    return this.heap.length === 0;
  }
  
  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].priority >= this.heap[parentIndex].priority) break;
      
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }
  
  bubbleDown(index) {
    while (true) {
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;
      let smallest = index;
      
      if (leftChild < this.heap.length && 
          this.heap[leftChild].priority < this.heap[smallest].priority) {
        smallest = leftChild;
      }
      
      if (rightChild < this.heap.length && 
          this.heap[rightChild].priority < this.heap[smallest].priority) {
        smallest = rightChild;
      }
      
      if (smallest === index) break;
      
      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }
}

/**
 * Trie (Prefix Tree) implementation for string operations
 */
export class Trie {
  constructor() {
    this.root = new TrieNode();
  }
  
  /**
   * Inserts a word into the trie
   * @param {string} word - Word to insert
   */
  insert(word) {
    let current = this.root;
    
    for (const char of word) {
      if (!current.children.has(char)) {
        current.children.set(char, new TrieNode());
      }
      current = current.children.get(char);
    }
    
    current.isEndOfWord = true;
  }
  
  /**
   * Searches for a word in the trie
   * @param {string} word - Word to search for
   * @returns {boolean} True if found
   */
  search(word) {
    let current = this.root;
    
    for (const char of word) {
      if (!current.children.has(char)) return false;
      current = current.children.get(char);
    }
    
    return current.isEndOfWord;
  }
  
  /**
   * Checks if there's any word starting with the given prefix
   * @param {string} prefix - Prefix to check
   * @returns {boolean} True if prefix exists
   */
  startsWith(prefix) {
    let current = this.root;
    
    for (const char of prefix) {
      if (!current.children.has(char)) return false;
      current = current.children.get(char);
    }
    
    return true;
  }
  
  /**
   * Returns all words with the given prefix
   * @param {string} prefix - Prefix to search for
   * @returns {string[]} Array of words with the prefix
   */
  findWordsWithPrefix(prefix) {
    let current = this.root;
    
    // Navigate to the prefix node
    for (const char of prefix) {
      if (!current.children.has(char)) return [];
      current = current.children.get(char);
    }
    
    // Collect all words from this node
    const words = [];
    this.collectWords(current, prefix, words);
    return words;
  }
  
  collectWords(node, currentWord, words) {
    if (node.isEndOfWord) {
      words.push(currentWord);
    }
    
    for (const [char, childNode] of node.children) {
      this.collectWords(childNode, currentWord + char, words);
    }
  }
}

class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
  }
}

