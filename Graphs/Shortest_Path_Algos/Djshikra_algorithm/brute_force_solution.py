# Dijkstra's Algorithm - Brute Force Implementation
# Time Complexity: O(V^2) | Space Complexity: O(V)
# Uses linear search instead of a priority queue (heap) to find the minimum distance node

def dijkstra_brute_force(graph, source):                        # graph = adjacency list where graph[i] = [[neighbor, weight], ...], source = starting node
    n = len(graph)                                              # total number of nodes in the graph. In our example: n = 5 (nodes 0,1,2,3,4)
    distances = [float('inf')] * n                              # initialize all distances as infinity (unreachable). State: [inf, inf, inf, inf, inf]
    distances[source] = 0                                       # distance from source to itself is always 0. State: [0, inf, inf, inf, inf]
    visited = [False] * n                                       # tracks which nodes are finalized. State: [False, False, False, False, False]

    for _ in range(n):                                          # main loop: runs V times, processes one node per iteration
        min_distance = float('inf')                             # reset min tracker to find the closest unvisited node
        min_node = -1                                           # -1 means no node found yet

        for node in range(n):                                   # LINEAR SCAN over all nodes — this is the "brute force" part O(V)
            if not visited[node] and distances[node] < min_distance:  # pick the unvisited node with the smallest known distance
                min_distance = distances[node]                  # update the smallest distance found so far
                min_node = node                                 # record which node has that smallest distance

        if min_node == -1:                                      # if no unvisited reachable node left, all reachable nodes are done
            break                                               # exit early — remaining nodes are unreachable

        visited[min_node] = True                                # mark this node as finalized; its shortest distance is now locked in

        for neighbor, weight in graph[min_node]:                # explore every outgoing edge from the current node
            new_distance = distances[min_node] + weight         # calculate distance to neighbor going through current node (relaxation)
            if new_distance < distances[neighbor]:              # if this new path is shorter than what we knew before
                distances[neighbor] = new_distance              # update with the shorter distance — this is "edge relaxation"

    return distances                                            # return final shortest distances from source to every node


# ─── Run with example graph ─────────────────────────────────────────────────────

if __name__ == "__main__":
    graph = [
        [[1, 4], [2, 1]],        # Node 0 → Node 1 (weight 4), Node 2 (weight 1)
        [[3, 1]],                 # Node 1 → Node 3 (weight 1)
        [[1, 2], [3, 5]],        # Node 2 → Node 1 (weight 2), Node 3 (weight 5)
        [[4, 3]],                 # Node 3 → Node 4 (weight 3)
        []                        # Node 4 → (no outgoing edges)
    ]

    source_node = 0
    result = dijkstra_brute_force(graph, source_node)

    print(f"Shortest distances from Node {source_node}: {result}")
    for node, dist in enumerate(result):
        print(f"  Node {source_node} → Node {node} : {dist}")
