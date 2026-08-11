var maxAreaOfIsland = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Direction array: [row_offset, col_offset]
    const dir = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // DOWN, RIGHT, UP, LEFT

    const dfs = (row, col) => {
        // STEP 3 — Base case: out of bounds or water (0)
        if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] === 0) {
            return 0;
        }

        // STEP 4 — Sink this cell (mark visited)
        grid[row][col] = 0;

        // STEP 5 — Count this cell + explore all 4 directions using dir array
        let area = 1;
        for (const [dr, dc] of dir) {
            area += dfs(row + dr, col + dc);
        }

        // STEP 6 — Return total area
        return area;
    };

    // STEP 7 — Scan every cell
    let maxArea = 0;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // STEP 8 — Found unvisited land → explore
            if (grid[row][col] === 1) {
                const islandArea = dfs(row, col);
                // STEP 9 — Update max
                maxArea = Math.max(maxArea, islandArea);
            }
        }
    }

    return maxArea;
};
