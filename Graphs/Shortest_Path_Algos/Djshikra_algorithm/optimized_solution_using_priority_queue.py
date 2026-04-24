# Dijkstra's Algorithm — Shortest Distance from source to all nodes
# Works on: Weighted graphs with NON-NEGATIVE edge weights
# Optimized using a Min-Heap (Priority Queue) — O((V + E) log V)

# Python's heapq module provides a min-heap implementation out of the box.
# In JS we had to build a MinHeap class manually, but Python gives us heappush/heappop.
# heapq always pops the smallest element — perfect for Dijkstra's.
import heapq


def dijkstra_optimized(graph, source):

    # Get the total number of nodes in the graph. In our example: n = 5
    n = len(graph)

    # Initialize all distances as infinity — means "not yet reachable".
    # State: [inf, inf, inf, inf, inf]
    distances = [float('inf')] * n

    # Distance from source to itself is always 0.
    # State: [0, inf, inf, inf, inf]
    distances[source] = 0

    # Create a min-heap (priority queue). Each entry is (distance, node).
    # We push the source node with distance 0. The heap always gives us
    # the node with the smallest distance first — replacing the O(V) linear
    # scan from the brute-force approach with O(log V) extraction.
    pq = []
    heapq.heappush(pq, (0, source))

    # Keep processing until the heap is empty (all reachable nodes handled).
    while pq:

        # Extract the node with the smallest distance from the heap.
        # This is O(log V) — the key optimization over brute force's O(V) scan.
        node_weight, node = heapq.heappop(pq)

        # STALE NODE CHECK: If we already found a shorter path to this node
        # before we got to process it, skip it. This happens because we push
        # new (distance, node) pairs without removing old ones from the heap.
        # Example: Node 1 might be in heap as (4,1) and later as (3,1).
        # When we pop (4,1), distances[1] is already 3, so 4 > 3 → skip.
        if node_weight > distances[node]:
            continue

        # Relax all outgoing edges of the current node.
        # For each neighbor, check if going through current node is shorter.
        for neighbor, weight in graph[node]:

            # Calculate the distance to this neighbor via the current node.
            # new_distance = (shortest known distance to current node) + (edge weight)
            new_distance = distances[node] + weight

            # If this new path is shorter than what we previously knew,
            # update the distance and push the neighbor into the heap
            # with its new shorter distance so it gets processed later.
            if new_distance < distances[neighbor]:
                distances[neighbor] = new_distance
                heapq.heappush(pq, (new_distance, neighbor))

    # Return the final shortest distances from source to every node.
    return distances


# ─── Run with example graph ─────────────────────────────────────────────────────

if __name__ == "__main__":
    # Adjacency list: graph[node] = [[neighbour, weight], ...]
    graph = [
        [[1, 4], [2, 1]],        # Node 0 → Node 1 (weight 4), Node 2 (weight 1)
        [[3, 1]],                 # Node 1 → Node 3 (weight 1)
        [[1, 2], [3, 5]],        # Node 2 → Node 1 (weight 2), Node 3 (weight 5)
        [[4, 3]],                 # Node 3 → Node 4 (weight 3)
        []                        # Node 4 → (no outgoing edges)
    ]

    source_node = 0
    result = dijkstra_optimized(graph, source_node)

    print(f"Shortest distances from Node {source_node}: {result}")
    for node, dist in enumerate(result):
        print(f"  Node {source_node} → Node {node} : {dist}")
