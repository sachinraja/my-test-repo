/**
 * Graph algorithms and data structures
 */

export class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }
  
  /**
   * Adds a vertex to the graph
   * @param {string} vertex - Vertex to add
   */
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Map());
    }
  }
  
  /**
   * Adds an edge between two vertices
   * @param {string} from - Source vertex
   * @param {string} to - Destination vertex
   * @param {number} [weight=1] - Edge weight
   */
  addEdge(from, to, weight = 1) {
    this.addVertex(from);
    this.addVertex(to);
    this.adjacencyList.get(from).set(to, weight);
  }
  
  /**
   * Performs breadth-first search starting from a vertex
   * @param {string} start - Starting vertex
   * @returns {string[]} Array of vertices in BFS order
   */
  bfs(start) {
    if (!this.adjacencyList.has(start)) return [];
    
    const visited = new Set();
    const queue = [start];
    const result = [];
    
    visited.add(start);
    
    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);
      
      const neighbors = this.adjacencyList.get(vertex);
      for (const neighbor of neighbors.keys()) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    
    return result;
  }
  
  /**
   * Performs depth-first search starting from a vertex
   * @param {string} start - Starting vertex
   * @returns {string[]} Array of vertices in DFS order
   */
  dfs(start) {
    if (!this.adjacencyList.has(start)) return [];
    
    const visited = new Set();
    const result = [];
    
    this.dfsHelper(start, visited, result);
    return result;
  }
  
  dfsHelper(vertex, visited, result) {
    visited.add(vertex);
    result.push(vertex);
    
    const neighbors = this.adjacencyList.get(vertex);
    for (const neighbor of neighbors.keys()) {
      if (!visited.has(neighbor)) {
        this.dfsHelper(neighbor, visited, result);
      }
    }
  }
  
  /**
   * Finds shortest path using Dijkstra's algorithm
   * @param {string} start - Starting vertex
   * @param {string} end - Ending vertex
   * @returns {{distance: number, path: string[]}} Object containing distance and path
   */
  dijkstra(start, end) {
    if (!this.adjacencyList.has(start) || !this.adjacencyList.has(end)) {
      return { distance: Infinity, path: [] };
    }
    
    const distances = new Map();
    const previous = new Map();
    const unvisited = new Set();
    
    // Initialize distances
    for (const vertex of this.adjacencyList.keys()) {
      distances.set(vertex, vertex === start ? 0 : Infinity);
      previous.set(vertex, null);
      unvisited.add(vertex);
    }
    
    while (unvisited.size > 0) {
      // Find vertex with minimum distance
      let current = null;
      let minDistance = Infinity;
      
      for (const vertex of unvisited) {
        const distance = distances.get(vertex);
        if (distance < minDistance) {
          minDistance = distance;
          current = vertex;
        }
      }
      
      if (current === null || minDistance === Infinity) break;
      if (current === end) break;
      
      unvisited.delete(current);
      
      // Update distances to neighbors
      const neighbors = this.adjacencyList.get(current);
      for (const [neighbor, weight] of neighbors) {
        if (unvisited.has(neighbor)) {
          const newDistance = distances.get(current) + weight;
          if (newDistance < distances.get(neighbor)) {
            distances.set(neighbor, newDistance);
            previous.set(neighbor, current);
          }
        }
      }
    }
    
    // Reconstruct path
    const path = [];
    let current = end;
    
    while (current !== null) {
      path.unshift(current);
      current = previous.get(current);
    }
    
    return {
      distance: distances.get(end),
      path: path[0] === start ? path : []
    };
  }
  
  /**
   * Detects if the graph has a cycle
   * @returns {boolean} True if cycle exists, false otherwise
   */
  hasCycle() {
    const visited = new Set();
    const recStack = new Set();
    
    for (const vertex of this.adjacencyList.keys()) {
      if (!visited.has(vertex)) {
        if (this.hasCycleHelper(vertex, visited, recStack)) {
          return true;
        }
      }
    }
    
    return false;
  }
  
  hasCycleHelper(vertex, visited, recStack) {
    visited.add(vertex);
    recStack.add(vertex);
    
    const neighbors = this.adjacencyList.get(vertex);
    for (const neighbor of neighbors.keys()) {
      if (!visited.has(neighbor)) {
        if (this.hasCycleHelper(neighbor, visited, recStack)) {
          return true;
        }
      } else if (recStack.has(neighbor)) {
        return true;
      }
    }
    
    recStack.delete(vertex);
    return false;
  }
}

