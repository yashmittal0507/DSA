// Brute Force — Recursive DFS (Top-Down: flow downhill from each cell)
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const result = [];

    const dfs = (r, c, visited) => {
        let pacific = false;
        let atlantic = false;

        if (r === 0 || c === 0) pacific = true;
        if (r === m - 1 || c === n - 1) atlantic = true;

        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (visited.has(`${nr},${nc}`)) continue;
            if (heights[nr][nc] > heights[r][c]) continue;

            visited.add(`${nr},${nc}`);
            const [p, a] = dfs(nr, nc, visited);
            if (p) pacific = true;
            if (a) atlantic = true;

            if (pacific && atlantic) return [true, true];
        }

        return [pacific, atlantic];
    };

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const visited = new Set();
            visited.add(`${r},${c}`);
            const [pacific, atlantic] = dfs(r, c, visited);
            if (pacific && atlantic) result.push([r, c]);
        }
    }

    return result;
};

// Brute Force — Iterative BFS (Top-Down: flow downhill from each cell)
var pacificAtlanticBFS = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (startR, startC) => {
        let pacific = false;
        let atlantic = false;
        const visited = new Set();
        const queue = [[startR, startC]];
        visited.add(`${startR},${startC}`);

        while (queue.length > 0) {
            const [r, c] = queue.shift();

            if (r === 0 || c === 0) pacific = true;
            if (r === m - 1 || c === n - 1) atlantic = true;

            if (pacific && atlantic) return true;

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (visited.has(`${nr},${nc}`)) continue;
                if (heights[nr][nc] > heights[r][c]) continue;

                visited.add(`${nr},${nc}`);
                queue.push([nr, nc]);
            }
        }

        return pacific && atlantic;
    };

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (bfs(r, c)) result.push([r, c]);
        }
    }

    return result;
};