// Optimized — Recursive DFS (Bottom-Up: flow uphill from ocean borders)
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const pacific = Array.from({ length: m }, () => Array(n).fill(false));
    const atlantic = Array.from({ length: m }, () => Array(n).fill(false));
    const result = [];

    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const dfs = (r, c, ocean) => {
        ocean[r][c] = true;

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (ocean[nr][nc]) continue;
            if (heights[nr][nc] < heights[r][c]) continue;

            dfs(nr, nc, ocean);
        }
    };

    for (let c = 0; c < n; c++) {
        dfs(0, c, pacific);
        dfs(m - 1, c, atlantic);
    }

    for (let r = 0; r < m; r++) {
        dfs(r, 0, pacific);
        dfs(r, n - 1, atlantic);
    }

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
};

// Optimized — Iterative BFS (Bottom-Up: flow uphill from ocean borders)
var pacificAtlanticBFS = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const pacific = Array.from({ length: m }, () => Array(n).fill(false));
    const atlantic = Array.from({ length: m }, () => Array(n).fill(false));
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (queue, ocean) => {
        while (queue.length > 0) {
            const [r, c] = queue.shift();

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (ocean[nr][nc]) continue;
                if (heights[nr][nc] < heights[r][c]) continue;

                ocean[nr][nc] = true;
                queue.push([nr, nc]);
            }
        }
    };

    const pacificQueue = [];
    const atlanticQueue = [];

    for (let c = 0; c < n; c++) {
        pacific[0][c] = true;
        pacificQueue.push([0, c]);
        atlantic[m - 1][c] = true;
        atlanticQueue.push([m - 1, c]);
    }

    for (let r = 0; r < m; r++) {
        pacific[r][0] = true;
        pacificQueue.push([r, 0]);
        atlantic[r][n - 1] = true;
        atlanticQueue.push([r, n - 1]);
    }

    bfs(pacificQueue, pacific);
    bfs(atlanticQueue, atlantic);

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
};