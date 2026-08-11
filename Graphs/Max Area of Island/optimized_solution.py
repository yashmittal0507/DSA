class Solution:
    def maxAreaOfIsland(self, grid):

        # STEP 1 — Get the dimensions of the grid
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Direction array: [row_offset, col_offset]
        dir = [[1, 0], [0, 1], [-1, 0], [0, -1]]   # DOWN, RIGHT, UP, LEFT

        def dfs(row, col):
            # STEP 3 — Base case: stop if out of bounds OR cell is water (0)
            if row < 0 or row >= rows or col < 0 or col >= cols or grid[row][col] == 0:
                return 0

            # STEP 4 — Sink this cell: mark as visited by changing 1 → 0
            grid[row][col] = 0

            # STEP 5 — Count this cell + explore all 4 neighbors using dir array
            area = 1
            for dr, dc in dir:
                area += dfs(row + dr, col + dc)

            # STEP 6 — Return total area
            return area

        # STEP 7 — Scan every cell in the grid
        maxArea = 0
        for row in range(rows):
            for col in range(cols):
                # STEP 8 — Found unvisited land → explore
                if grid[row][col] == 1:
                    islandArea = dfs(row, col)
                    # STEP 9 — Update the maximum area
                    maxArea = max(maxArea, islandArea)

        return maxArea
