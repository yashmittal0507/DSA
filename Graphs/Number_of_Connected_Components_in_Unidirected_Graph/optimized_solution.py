from typing import List

def connectedComponents(n: int, edges: List[List[int]]) -> int:

    parent = list(range(n))
    rank = [0] * n
    components = n

    def find(x: int) -> int:
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x: int, y: int) -> bool:
        root_x = find(x)
        root_y = find(y)

        if root_x == root_y:
            return False

        if rank[root_x] > rank[root_y]:
            parent[root_y] = root_x
        elif rank[root_x] < rank[root_y]:
            parent[root_x] = root_y
        else:
            parent[root_y] = root_x
            rank[root_x] += 1

        return True

    for [u, v] in edges:
        if union(u, v):
            components -= 1

    return components


# ============================================
# Tests
# ============================================
if __name__ == "__main__":
    # Test 1: Two connected components
    #   0---1    3
    #   |        |
    #   2        4
    assert connectedComponents(5, [[0,1],[1,2],[3,4]]) == 2, "Test 1 Failed"

    # Test 2: Single component (all connected)
    #   0---1---2---3
    assert connectedComponents(4, [[0,1],[1,2],[2,3]]) == 1, "Test 2 Failed"

    # Test 3: No edges — each node is its own component
    assert connectedComponents(4, []) == 4, "Test 3 Failed"

    # Test 4: Single node
    assert connectedComponents(1, []) == 1, "Test 4 Failed"

    # Test 5: All nodes connected via redundant edges
    assert connectedComponents(3, [[0,1],[1,2],[0,2]]) == 1, "Test 5 Failed"

    print("All tests passed!")

