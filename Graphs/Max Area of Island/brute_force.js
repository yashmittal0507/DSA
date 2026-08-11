var maxAreaOfIsland = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Create a visited set (using string keys "row,col")
    const visited = new Set();

    // STEP 3 — Direction array
    const dir = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // DOWN, RIGHT, UP, LEFT

    const dfs = (row, col) => {
        // STEP 4 — Base case: out of bounds, water, or already visited
        if (row < 0 || row >= rows || col < 0 || col >= cols) return 0;
        if (grid[row][col] === 0) return 0;
        if (visited.has(`${row},${col}`)) return 0;

        // STEP 5 — Mark as visited
        visited.add(`${row},${col}`);

        // STEP 6 — Count this cell + explore 4 directions using dir array
        let area = 1;
        for (const [dr, dc] of dir) {
            area += dfs(row + dr, col + dc);
        }

        // STEP 7 — Return total area
        return area;
    };

    // STEP 8 — Scan every cell
    let maxArea = 0;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // STEP 9 — Only explore unvisited land
            if (grid[row][col] === 1 && !visited.has(`${row},${col}`)) {
                const islandArea = dfs(row, col);
                // STEP 10 — Update max
                maxArea = Math.max(maxArea, islandArea);
            }
        }
    }

    return maxArea;
};
