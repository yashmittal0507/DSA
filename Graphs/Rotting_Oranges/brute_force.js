var orangesRotting = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Direction array: down, up, right, left
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let minutes = 0;

    // STEP 3 — Simulate minute by minute
    while (true) {

        // STEP 4 — Count remaining fresh oranges
        let fresh = 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) fresh++;
            }
        }

        // STEP 5 — If no fresh oranges, we're done
        if (fresh === 0) return minutes;

        // STEP 6 — Find all fresh oranges adjacent to at least one rotten orange
        const toRot = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) {
                    for (const [dr, dc] of directions) {
                        const nr = r + dr;
                        const nc = c + dc;
                        // STEP 7 — If this fresh cell has a rotten neighbor, schedule it for rotting
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 2) {
                            toRot.push([r, c]);
                            break;    // one rotten neighbor is enough; break to avoid duplicate push
                        }
                    }
                }
            }
        }

        // STEP 8 — If no orange was found to rot, it's impossible
        if (toRot.length === 0) return -1;

        // STEP 9 — Apply all rottings at once (simulate "simultaneous" spreading)
        for (const [r, c] of toRot) {
            grid[r][c] = 2;
        }

        // STEP 10 — One minute has passed
        minutes++;
    }
};
