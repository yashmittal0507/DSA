/**
 * 305. Number of Islands II
 * Brute Force — BFS Recount After Each Operation
 *
 * Time:  O(k × m × n) — too slow for constraints
 * Space: O(m × n)
 *
 * @param {number} m
 * @param {number} n
 * @param {number[][]} positions
 * @return {number[]}
 */
var numIslands2 = function(m, n, positions) {
    const grid = Array.from({ length: m }, () => new Array(n).fill(0));
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    for (const [r, c] of positions) {
        grid[r][c] = 1;

        // Count islands from scratch using BFS
        let count = 0;
        const visited = Array.from({ length: m }, () => new Array(n).fill(false));

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 1 && !visited[i][j]) {
                    count++;
                    // BFS from (i, j)
                    const queue = [[i, j]];
                    visited[i][j] = true;

                    while (queue.length > 0) {
                        const [x, y] = queue.shift();

                        for (const [dx, dy] of directions) {
                            const nx = x + dx;
                            const ny = y + dy;

                            if (
                                nx >= 0 && nx < m &&
                                ny >= 0 && ny < n &&
                                grid[nx][ny] === 1 &&
                                !visited[nx][ny]
                            ) {
                                visited[nx][ny] = true;
                                queue.push([nx, ny]);
                            }
                        }
                    }
                }
            }
        }

        result.push(count);
    }

    return result;
};
