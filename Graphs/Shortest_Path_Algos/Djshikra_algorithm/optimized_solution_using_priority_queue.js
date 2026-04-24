// Dijkstra's Algorithm — Shortest Distance from source to all nodes
// Works on: Weighted graphs with NON-NEGATIVE edge weights
// Optimized using a Min-Heap (Priority Queue) — O((V + E) log V)

// ===================== Min-Heap (Priority Queue) =====================
// Why do we need this?
// In the brute-force approach, we scan ALL nodes to find the one with
// the smallest distance — that's O(V) per iteration → O(V²) total.
// A Min-Heap lets us extract the minimum in O(log V) instead of O(V).

class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Push a [distance, node] pair into the heap
    push(val) {
        this.heap.push(val);
        this._bubbleUp(this.heap.length - 1);
    }

    // Pop the pair with the smallest distance
    pop() {
        const top = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._sinkDown(0);
        }
        return top;
    }

    // Check if the heap is empty
    isEmpty() {
        return this.heap.length === 0;
    }

    // Bubble up: move a newly inserted element to its correct position
    _bubbleUp(i) { // it can be also called as heapifyUp
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.heap[parent][0] <= this.heap[i][0]) break;
            [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
            i = parent;
        }
    }

    // Sink down: move the root element to its correct position
    _sinkDown(i) { // it can be also called as heapifyDown
        const n = this.heap.length;
        while (true) {
            let smallest = i;
            const left = 2 * i + 1;
            const right = 2 * i + 2;

            if (left < n && this.heap[left][0] < this.heap[smallest][0]) {
                smallest = left;
            }
            if (right < n && this.heap[right][0] < this.heap[smallest][0]) {
                smallest = right;
            }
            if (smallest === i) break;
            [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
            i = smallest;
        }
    }
}

// ===================== Dijkstra's Algorithm =====================

const dijkstraOptimized = (graph, source) => {
    const n = graph.length;

    // Step 1: Initialize distances to Infinity, source to 0
    const distance = new Array(n).fill(Infinity);
    distance[source] = 0;



    // Step 3: Create a min-heap and push the source node
    // Each entry is [distance, node]
    const pq = new MinHeap();
    pq.push([0, source]);

    // Step 4: Process nodes from the heap
    while (!pq.isEmpty()) {
        // Step 4a: Extract the node with the smallest distance
        // This replaces the O(V) linear scan from the brute-force!
        const [nodeWeight, node] = pq.pop();

        /* check for stale nodes 
        (stale nodes are those whose weights are already updated 
         but still present in the heap with the old weight) */
        if (nodeWeight > distance[node]) continue;


        // Step 4d: Relax all neighbours of u
        for (let [neighbor, weight] of graph[node]) {
            let newDistance = distance[node] + weight;
            if (newDistance < distance[neighbor]) {
                distance[neighbor] = newDistance;
                pq.push([newDistance, neighbor]);
            }
        }
    }

    return distance;
};

// ---------- Example Usage ----------

// Adjacency list: graph[node] = [[neighbour, weight], ...]
const graph = [
    [[1, 4], [2, 1]],        // Node 0 → Node 1 (weight 4), Node 2 (weight 1)
    [[3, 1]],                 // Node 1 → Node 3 (weight 1)
    [[1, 2], [3, 5]],        // Node 2 → Node 1 (weight 2), Node 3 (weight 5)
    [[4, 3]],                 // Node 3 → Node 4 (weight 3)
    []                        // Node 4 → (no outgoing edges)
];

console.log(dijkstraOptimized(graph, 0));
// Output: [0, 3, 1, 4, 7]

export default MinHeap