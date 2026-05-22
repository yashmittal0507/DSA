from collections import deque

def topologicalSortUsingKahns(graph, noOfNodes):
    # Initialize indegree array with 0s
    indegree = [0] * noOfNodes
    ans = []

    # Calculate indegrees for all nodes
    for i in range(noOfNodes):
        for neighbor in graph[i]:
            indegree[neighbor] += 1
    
    # Initialize queue with all nodes having 0 indegree
    # Note: We append the index (node ID), not the value 0
    queue = deque()
    for i in range(noOfNodes):
        if indegree[i] == 0:
            queue.append(i)

    while queue:
        currNode = queue.popleft()
        ans.append(currNode)
        
        # Reduce indegree for all neighbors
        for neighbor in graph[currNode]:
            indegree[neighbor] -= 1
            # If indegree becomes 0, add to queue
            if indegree[neighbor] == 0:
                queue.append(neighbor)
            
    # If the length of ans is not equal to noOfNodes, 
    # it means the graph has a cycle (not possible in a DAG)
    return ans

# --- Test Runner with Examples from graph_notes.md ---

if __name__ == "__main__":
    examples = [
        {
            "name": "Example 1 (Standard DAG)",
            "noOfNodes": 6,
            "adjList": [
                [],      # 0
                [],      # 1
                [3],     # 2
                [1],     # 3
                [0, 1],  # 4
                [0, 2]   # 5
            ]
        },
        {
            "name": "Example 2 (Disconnected Graph)",
            "noOfNodes": 6,
            "adjList": [
                [],      # 0
                [],      # 1
                [],      # 2
                [1],     # 3
                [1],     # 4
                [0, 2]   # 5
            ]
        }
    ]

    print("--- Running Kahn's Algorithm Tests ---\n")
    for ex in examples:
        print(f"Testing: {ex['name']}")
        result = topologicalSortUsingKahns(ex['adjList'], ex['noOfNodes'])
        print(f"Topological Order: {result}")
        
        # Basic Validation: Check if all nodes are present
        if len(result) == ex['noOfNodes']:
            print("Status: ✅ Success (All nodes covered)\n")
        else:
            print(f"Status: ❌ Failure (Expected {ex['noOfNodes']} nodes, got {len(result)})\n")
