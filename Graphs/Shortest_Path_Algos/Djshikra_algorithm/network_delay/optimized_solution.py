#   
# Leetcode:743 Network Delay Time
# You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node, vi is the target node, and wi is the time it takes for a signal to travel from source to target.

# We will send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal. If it is impossible for all the n nodes to receive the signal, return -1.


# Example 1:

#Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
#Output: 2


# Example 2:

#Input: times = [[1,2,1]], n = 2, k = 1
#Output: 1

# Example 3:

#Input: times = [[1,2,1]], n = 2, k = 2
#Output: -1


# ─── Solution using Priority Queue (Optimized Dijkstra) ────────────────────────
# Time Complexity: O((V + E) log V) | Space Complexity: O(V + E)
# This is a direct application of Dijkstra's algorithm.
# The answer = max(shortest distance from source k to every node).

# Python's heapq module gives us a min-heap out of the box.
# heapq.heappush() inserts in O(log n), heapq.heappop() extracts the smallest in O(log n).
import heapq


def networkDelayTime(times, n, k):

    # Step 1: Build adjacency list from the times array.
    # graph[u] = [(v, w), ...] means directed edge from node u to node v with weight w.
    # We create n+1 lists because nodes are 1-indexed (1 to n). Index 0 stays empty/unused.
    # Example: times = [[2,1,1],[2,3,1],[3,4,1]] →
    #   graph[1] = []
    #   graph[2] = [(1,1), (3,1)]   ← node 2 connects to node 1 (weight 1) and node 3 (weight 1)
    #   graph[3] = [(4,1)]           ← node 3 connects to node 4 (weight 1)
    #   graph[4] = []
    graph = [[] for _ in range(n + 1)]                          # create n+1 empty lists (one per node + index 0)
    for u, v, w in times:                                        # destructure each edge into source u, target v, weight w
        graph[u].append((v, w))                                  # add (target, weight) to source's neighbor list

    # Step 2: Initialize all distances as infinity — means "signal hasn't reached this node yet".
    # distances[i] = shortest time for the signal to travel from source k to node i.
    # Example initial state: distances = [inf, inf, inf, inf, inf] for n=4 (index 0 unused)
    distances = [float('inf')] * (n + 1)                         # n+1 because nodes are 1-indexed

    # Distance from source to itself is always 0 — signal starts here, no travel time needed.
    # Example: k=2 → distances = [inf, inf, 0, inf, inf]
    distances[k] = 0                                             # source to itself = 0 time

    # Step 3: Create a min-heap (priority queue) and push the source node.
    # Each entry is a tuple (distance, node). Python's heapq sorts by the first element,
    # so the smallest distance is always popped first — exactly what Dijkstra needs.
    # We push (0, k) meaning "node k is reachable with distance 0".
    pq = [(0, k)]                                                # heap initialized with source: (distance=0, node=k)

    # Step 4: Dijkstra's core loop — process nodes in order of shortest distance.
    # Keep going until the heap is empty (all reachable nodes have been processed).
    while pq:

        # Pop the node with the SMALLEST distance from the heap.
        # This is O(log V) — the key optimization over brute force's O(V) linear scan.
        # dist = the distance at which this entry was pushed into the heap.
        # node = the node this entry refers to.
        dist, node = heapq.heappop(pq)                           # extract min-distance node from heap

        # STALE ENTRY CHECK:
        # Since we push NEW (distance, node) entries without removing OLD ones,
        # the heap can contain outdated entries. Example:
        #   - Node 3 is first pushed as (5, 3), then later as (2, 3) when a shorter path is found.
        #   - When we pop (5, 3), distances[3] is already 2. Since 5 > 2, this entry is stale → skip it.
        # Without this check, we'd waste time re-processing edges from an outdated distance.
        if dist > distances[node]:                                # if this entry's distance is worse than what we already know
            continue                                              # skip — it's a stale/outdated entry

        # Relax all outgoing edges of the current node.
        # "Relaxation" means: "Can I reach this neighbor faster by going through the current node?"
        for neighbor, weight in graph[node]:                      # loop over all neighbors of current node

            # Calculate the distance to this neighbor if we go through current node.
            # new_dist = (shortest known distance to current node) + (edge weight to neighbor)
            new_dist = distances[node] + weight                   # distance via current node

            # If this new path is shorter than what we previously knew for this neighbor,
            # update the distance and push the neighbor into the heap so it gets processed later.
            if new_dist < distances[neighbor]:                    # found a shorter path to neighbor?
                distances[neighbor] = new_dist                    # update with the shorter distance
                heapq.heappush(pq, (new_dist, neighbor))         # push neighbor with new distance into heap

    # Step 5: Find the answer.
    # The signal spreads to ALL nodes simultaneously via shortest paths.
    # The LAST node to receive it determines the total delay time.
    # So the answer = max(shortest distance to each node).
    # We use distances[1:] to skip index 0 which is unused (nodes are 1-indexed).
    max_dist = max(distances[1:])                                 # find the maximum shortest distance among all nodes

    # If any node's distance is still infinity, it means the signal can't reach it → return -1.
    # Otherwise, return the max distance — that's how long until ALL nodes have the signal.
    return max_dist if max_dist != float('inf') else -1           # return -1 if any node is unreachable


# ─── Run with LeetCode examples ────────────────────────────────────────────────

if __name__ == "__main__":
    # Example 1: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2 → Expected: 2
    print(networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2))   # Output: 2

    # Example 2: times = [[1,2,1]], n = 2, k = 1 → Expected: 1
    print(networkDelayTime([[1, 2, 1]], 2, 1))                          # Output: 1

    # Example 3: times = [[1,2,1]], n = 2, k = 2 → Expected: -1 (node 1 unreachable)
    print(networkDelayTime([[1, 2, 1]], 2, 2))                          # Output: -1
