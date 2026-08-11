// LeetCode 1020: Number of Enclaves — Optimized
// Time: O(m × n) | Space: O(m × n)

// ============ Solution 1: Recursive DFS from Boundary (Top-Down) ============

var numEnclaves = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;

    const dfs = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] === 0) return;

        grid[r][c] = 0;

        dfs(r - 1, c);
        dfs(r + 1, c);
        dfs(r, c - 1);
        dfs(r, c + 1);
    };

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                dfs(i, j);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }

    return count;
};

// ============ Solution 2: Iterative BFS from Boundary ============

var numEnclavesBFS = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let queue = [];

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                queue.push([i, j]);
                grid[i][j] = 0;
            }
        }
    }

    let directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    while (queue.length > 0) {
        let [r, c] = queue.shift();

        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                grid[nr][nc] = 0;
                queue.push([nr, nc]);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }

    return count;
};