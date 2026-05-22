def topologicalSort(graph, noOfNodes):
    ans = []
    visited = set()

    def dfs(currNode):
        visited.add(currNode)
        # Using .get() to handle nodes that might not have any outgoing edges defined in the dict
        for neighbour in graph.get(currNode, []):
            if neighbour not in visited:
                dfs(neighbour)
        ans.append(currNode)  # Changed from .push() to .append()

    # range(noOfNodes) covers 0 to noOfNodes-1
    for i in range(noOfNodes):
        if i not in visited:
            dfs(i)
    
    # ans.reverse() works in-place and returns None, so we use slicing or reverse and return
    return ans[::-1]

# --- Test Cases and Driver Code ---

def validate_topological_sort(result, graph, noOfNodes):
    """
    Validates if a given result is a valid topological sort.
    """
    if len(result) != noOfNodes:
        return False, f"Expected {noOfNodes} nodes, but got {len(result)}"
    
    # Map node to its index in the topological order
    pos = {node: i for i, node in enumerate(result)}
    
    # Check every edge u -> v
    for u in graph:
        for v in graph[u]:
            if pos[u] > pos[v]:
                return False, f"Edge {u} -> {v} is violated! {u} appears at index {pos[u]} and {v} at {pos[v]}"
                
    return True, "Success"

if __name__ == "__main__":
    test_cases = [
        {
            "name": "Standard DAG (LeetCode Example)",
            "noOfNodes": 6,
            "graph": {
                5: [2, 0],
                4: [0, 1],
                2: [3],
                3: [1],
                0: [],
                1: []
            }
        },
        {
            "name": "Linear Dependencies",
            "noOfNodes": 4,
            "graph": {
                0: [1],
                1: [2],
                2: [3],
                3: []
            }
        },
        {
            "name": "Disconnected Components",
            "noOfNodes": 4,
            "graph": {
                0: [1],
                2: [3],
                1: [],
                3: []
            }
        }
    ]

    print("--- Running Topological Sort Tests ---\n")
    for tc in test_cases:
        print(f"Testing: {tc['name']}")
        print(f"Graph: {tc['graph']}")
        
        result = topologicalSort(tc['graph'], tc['noOfNodes'])
        print(f"Resulting Order: {result}")
        
        is_valid, message = validate_topological_sort(result, tc['graph'], tc['noOfNodes'])
        if is_valid:
            print(f"Status: ✅ PASSED\n")
        else:
            print(f"Status: ❌ FAILED - {message}\n")
