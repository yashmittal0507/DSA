/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
    // Get dimensions of the board
    const m = board.length;
    const n = board[0].length;

    // DFS function: tries to match word[index...] starting from (r, c)
    const dfs = (r, c, index, visited) => {
        // BASE CASE: all characters matched successfully
        if (index === word.length) return true;

        // OUT OF BOUNDS check
        if (r < 0 || r >= m || c < 0 || c >= n) return false;

        // ALREADY VISITED in current path — can't reuse
        if (visited.has(`${r},${c}`)) return false;

        // LETTER MISMATCH — this cell doesn't have the letter we need
        if (board[r][c] !== word[index]) return false;

        // Mark this cell as visited in current path
        visited.add(`${r},${c}`);

        // Try all 4 directions with the NEXT character
        const found =
            dfs(r - 1, c, index + 1, visited) || // UP
            dfs(r + 1, c, index + 1, visited) || // DOWN
            dfs(r, c - 1, index + 1, visited) || // LEFT
            dfs(r, c + 1, index + 1, visited);   // RIGHT

        // BACKTRACK: unmark this cell so other paths can use it
        visited.delete(`${r},${c}`);

        return found;
    };

    // Try every cell as a possible starting point
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            // Only start DFS if first letter matches
            if (board[r][c] === word[0]) {
                if (dfs(r, c, 0, new Set())) return true;
            }
        }
    }

    // No starting cell could form the word
    return false;
};
