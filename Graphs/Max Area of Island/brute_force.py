class Solution:
    def maxAreaOfIsland(self, grid):

        # STEP 1 — Get grid dimensions
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Create a visited set to track explored cells
        visited = set()

        # STEP 3 — Direction array
        dir = [[1, 0], [0, 1], [-1, 0], [0, -1]]   # DOWN, RIGHT, UP, LEFT

        def dfs(row, col):
            # STEP 4 — Base case: stop if out of bounds, water, or already visited
            if row < 0 or row >= rows or col < 0 or col >= cols:
                return 0
            if grid[row][col] == 0:
                return 0
            if (row, col) in visited:
                return 0

            # STEP 5 — Mark this cell as visited
            visited.add((row, col))

            # STEP 6 — Count this cell + explore all 4 neighbors using dir array
            area = 1
            for dr, dc in dir:
                area += dfs(row + dr, col + dc)

            # STEP 7 — Return total area
            return area

        # STEP 8 — Scan every cell in the grid
        maxArea = 0
        for row in range(rows):
            for col in range(cols):
                # STEP 9 — Start DFS only on unvisited land cells
                if grid[row][col] == 1 and (row, col) not in visited:
                    islandArea = dfs(row, col)
                    # STEP 10 — Update maximum area
                    maxArea = max(maxArea, islandArea)

        return maxArea
