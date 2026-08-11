var orangesRotting = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Queue for BFS and counter for fresh oranges
    const queue = [];
    let fresh = 0;

    // STEP 3 — Scan the grid: collect all rotten oranges into queue, count fresh
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) queue.push([r, c]);
            else if (grid[r][c] === 1) fresh++;
        }
    }

    // STEP 4 — Edge case: no fresh oranges → 0 minutes needed
    if (fresh === 0) return 0;

    // STEP 5 — Direction array: down, up, right, left
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let minutes = 0;

    // STEP 6 — BFS: process level by level (each level = 1 minute)
    while (queue.length > 0 && fresh > 0) {
        minutes++;                          // one minute passes per BFS level
        const size = queue.length;          // how many cells to process this minute
        for (let i = 0; i < size; i++) {
            const [r, c] = queue.shift();   // take one rotten orange from the front
            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                // STEP 7 — If neighbor is a fresh orange, rot it
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;       // mark as rotten so we don't process it again
                    fresh--;               // one less fresh orange
                    queue.push([nr, nc]);  // it will spread rot next minute
                }
            }
        }
    }

    // STEP 8 — If all fresh oranges are gone, return time; else impossible
    return fresh === 0 ? minutes : -1;
};
