from typing import List

class Solution:
    def validPath(self, n: int, edges: List[List[int]], source: int, destination: int) -> bool:
        # first we will create a adjacencyMap also called as graph for the given edges

        graph={}
        for u,v in edges:
            if u not in graph:
                graph[u]=[]
            if v not in graph:
                graph[v]=[]
            
            graph[u].append(v)
            graph[v].append(u)
        
        visited = set()
        def dfs(currentNode):
            if currentNode == destination:
                return True
            visited.add(currentNode)
            for neighbour in graph[currentNode]:
                if neighbour not in visited:
                    return dfs(neighbour)
                        
            return False

        return dfs(source)

s = Solution()
print(s.validPath(3, [[0,1],[1,2],[2,0]], 0, 2))   # Expected: True
print(s.validPath(6, [[0,1],[0,2],[3,5],[5,4],[4,3]], 0, 5))  # Expected: False
