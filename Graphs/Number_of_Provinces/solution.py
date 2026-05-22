from typing import List
class Solution:
    def findCircleNum(self, isConnected: List[List[int]]) -> int:
        numberOfProvinces=0
        rows= len(isConnected)
        visited = [False]*rows


        def dfs(city):
            visited[city]=True
            for neighbour in range(city):
                if isConnected[city][neighbour] == 1 and not visited[neighbour]:
                    dfs(neighbour)

        for city in range(rows):
            if not visited[city]:
                numberOfProvinces+=1
                dfs(city)
        return numberOfProvinces

if __name__ == "__main__":
    sol = Solution()

    # Cities 0 and 1 connected, city 2 alone → 2 provinces
    isConnected1 = [[1,1,0],[1,1,0],[0,0,1]]
    print(sol.findCircleNum(isConnected1))  # Expected: 2

    # All cities isolated → 3 provinces
    isConnected2 = [[1,0,0],[0,1,0],[0,0,1]]
    print(sol.findCircleNum(isConnected2))  # Expected: 3

    # All cities connected → 1 province
    isConnected3 = [[1,1,1],[1,1,1],[1,1,1]]
    print(sol.findCircleNum(isConnected3))  # Expected: 1

    # 4 cities: two pairs connected → 2 provinces
    isConnected4 = [[1,1,0,0],[1,1,0,0],[0,0,1,1],[0,0,1,1]]
    print(sol.findCircleNum(isConnected4))  # Expected: 2
