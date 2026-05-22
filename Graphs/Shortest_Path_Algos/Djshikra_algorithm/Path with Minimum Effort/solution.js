/*
Leetcode 1631: Path With Minimum Effort

You are a hiker preparing for an upcoming hike. You are given heights, a 2D
array of size rows x columns, where heights[row][col] represents the height
of cell (row, col). You are situated in the top-left cell (0, 0) and you
want to travel to the bottom-right cell (rows-1, columns-1). You can move
up, down, left, or right.

A route's effort is the MAXIMUM ABSOLUTE DIFFERENCE in heights between two
consecutive cells of the route. Return the minimum effort required to travel
from the top-left cell to the bottom-right cell.

Example 1:
Input: heights = [[1,2,2],[3,8,2],[5,3,5]]
Output: 2
Explanation: The route [1,3,5,3,5] has max abs-diff = 2 between consecutive
cells, which is the minimum possible.

Example 2:
Input: heights = [[1,2,3],[3,8,4],[5,3,5]]
Output: 1

Example 3:
Input: heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]
Output: 0
*/

import MinHeap from '../optimized_solution_using_priority_queue';

/**
 * @param {number[][]} heights
 * @return {number}
 */
const minimumEffortPath = (heights) => {
    const rows = heights.length;
    const cols = heights[0].length;

    // effort[r][c] = best (smallest) "max-jump" we have seen for any path (0,0) → (r,c).
    // Initialized to Infinity for unreached cells. Source has effort 0 (no step yet).
    const effort = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
    effort[0][0] = 0;

    // 4 directions: up, down, left, right
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    // Min-heap of [currentEffort, row, col] — orders by the first element (effort)
    const pq = new MinHeap();
    pq.push([0, 0, 0]);

    while (!pq.isEmpty()) {
        const [currEffort, r, c] = pq.pop();

        // Early exit — first pop of the destination is final by the greedy guarantee.
        if (r === rows - 1 && c === cols - 1) return currEffort;

        // Stale entry check (lazy deletion). We may have pushed a fresher, smaller
        // effort for this cell after this entry was queued; if so, skip.
        if (currEffort > effort[r][c]) continue;

        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

            // "Edge weight" between two cells = absolute height difference.
            const diff = Math.abs(heights[r][c] - heights[nr][nc]);

            // KEY DIFFERENCE FROM CLASSIC DIJKSTRA:
            // Path cost is the MAX edge weight along the path, not the SUM.
            // So relax with max(currEffort, diff) instead of currEffort + weight.
            const newEffort = Math.max(currEffort, diff);

            if (newEffort < effort[nr][nc]) {
                effort[nr][nc] = newEffort;
                pq.push([newEffort, nr, nc]);
            }
        }
    }

    // Fallback if loop ends without an early-exit hit (shouldn't happen for connected grids).
    return effort[rows - 1][cols - 1];
};

console.log(minimumEffortPath([[1, 2, 2], [3, 8, 2], [5, 3, 5]]));                // 2
console.log(minimumEffortPath([[1, 2, 3], [3, 8, 4], [5, 3, 5]]));                // 1
console.log(minimumEffortPath([[1, 2, 1, 1, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 1, 1, 2, 1]])); // 0

export default minimumEffortPath;
