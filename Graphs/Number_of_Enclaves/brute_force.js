// LeetCode 1020: Number of Enclaves — Brute Force (DFS from boundary with fresh visited per boundary cell)
// Time: O(B × m × n) where B = boundary land cells | Space: O(m × n)

var numEnclaves = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let reachable = Array.from({ length: rows }, () => Array(cols).fill(false));

    const dfs = (r, c, visited) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] === 0 || visited[r][c]) return;

        visited[r][c] = true;
        reachable[r][c] = true;

        dfs(r - 1, c, visited);
        dfs(r + 1, c, visited);
        dfs(r, c - 1, visited);
        dfs(r, c + 1, visited);
    };

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                let visited = Array.from({ length: rows }, () => Array(cols).fill(false));
                dfs(i, j, visited);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1 && !reachable[i][j]) count++;
        }
    }

    return count;
};