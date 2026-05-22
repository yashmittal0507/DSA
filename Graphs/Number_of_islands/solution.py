from typing import List
class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid:
            return 0
        noOfIslands=0
        rows,columns = len(grid),len(grid[0])

        def dfs(row,column):
            if row < 0 or column < 0 or row >= rows or column >=columns:
                return
            if grid[row][column]== '0':
                return
            
            grid[row][column] = '0'  # Sink the cell (mark as visited)
            directions = [[-1,0],[1,0],[0,-1],[0,1]]

            for r,c in directions:
                newRow = r+row
                newColumn = c+column
                dfs(newRow,newColumn)



        for r in range(rows):
            for c in range(columns):
                if grid[r][c]== '1':
                    noOfIslands += 1
                    dfs(r,c) # sink the whole island

        return noOfIslands

if __name__ == "__main__":
    sol = Solution()

    # 3 islands
    grid1 = [
        ["1","1","0","0","0"],
        ["1","1","0","0","0"],
        ["0","0","1","0","0"],
        ["0","0","0","1","1"]
    ]
    print(sol.numIslands(grid1))  # Expected: 3

    # 1 island
    grid2 = [
        ["1","1","1","1","0"],
        ["1","1","0","1","0"],
        ["1","1","0","0","0"],
        ["0","0","0","0","0"]
    ]
    print(sol.numIslands(grid2))  # Expected: 1

    # All water
    grid3 = [
        ["0","0","0"],
        ["0","0","0"]
    ]
    print(sol.numIslands(grid3))  # Expected: 0

    # All land
    grid4 = [
        ["1","1"],
        ["1","1"]
    ]
    print(sol.numIslands(grid4))  # Expected: 1