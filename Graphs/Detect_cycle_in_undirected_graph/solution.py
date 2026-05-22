# detect cycle in a undirected graph 
#Given a graph with n vertices and m edges, detect if there is a cycle in the graph.The graph doesn't have any directions
#We can travel to and from a vertice means its a 2 way connection. So find out if that graph has any cycle.
# This problem is not on leetcode, it's a general graph problem.

def detectCycleInUndirectedGraph(edges):
    adjacencyMapGraph = {}
    for u,v in edges:
        if u not in adjacencyMapGraph:
            adjacencyMapGraph[u]=[]
        if v not in adjacencyMapGraph:
            adjacencyMapGraph[v]=[]
        
        adjacencyMapGraph[u].append(v)
        adjacencyMapGraph[v].append(u)

    visited= set()
    #lets start traversing with the root node which is 0
    def dfs(currNode, parentNode):
        visited.add(currNode)
        for neighbour in adjacencyMapGraph[currNode]:
            if neighbour not in visited:
                if dfs(neighbour, currNode):
                    return True
            elif neighbour != parentNode:
                return True
        return False # this means we have traversed the entire graph and could not detect a cycle

    return dfs(0, None)







print(detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 0]])); # true 0-1-2-0 forms a cycle
print(f"{detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 3]])}"); # false no back edge
print(detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 3], [3, 4], [1, 4]])); # true 1-2-3-4-1 forms a cycle # true 1-2-3-4-1 forms a cycle

