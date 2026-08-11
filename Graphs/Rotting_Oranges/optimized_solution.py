from collections import deque

class Solution:
    def orangesRotting(self, grid):

        # STEP 1 — Get grid dimensions
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Queue for BFS and counter for fresh oranges
        queue = deque()
        fresh = 0

        # STEP 3 — Scan the grid: collect rotten oranges, count fresh
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 2:
                    queue.append((r, c))     # all rotten oranges are BFS sources
                elif grid[r][c] == 1:
                    fresh += 1               # count fresh oranges

        # STEP 4 — Edge case: no fresh oranges
        if fresh == 0:
            return 0

        # STEP 5 — Direction array: down, up, right, left
        directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        minutes = 0

        # STEP 6 — BFS level by level (each level = 1 minute)
        while queue and fresh > 0:
            minutes += 1                     # one minute passes per BFS level
            for _ in range(len(queue)):      # process only current level's cells
                r, c = queue.popleft()       # take rotten orange from front
                for dr, dc in directions:
                    nr, nc = r + dr, c + dc
                    # STEP 7 — Rot fresh neighbors
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                        grid[nr][nc] = 2     # mark as rotten
                        fresh -= 1           # one less fresh orange
                        queue.append((nr, nc))   # will spread next minute

        # STEP 8 — Return result
        return minutes if fresh == 0 else -1
