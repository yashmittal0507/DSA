/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
    const m = board.length;
    const n = board[0].length;

    const dfs = (r, c, wordIndex) => {
        if (wordIndex === word.length) {
            return true
        }
        if (r < 0 || c < 0 || r >= m || c >= n) {
            return false
        }
        if (board[r][c] !== word[wordIndex]) {
            return false
        }
        let temp = board[r][c];
        board[r][c] = '#';
        const dir = [[0, 1], [1, 0], [-1, 0], [0, -1]];
        for (const [dr, dc] of dir) {
            const nr = r + dr;
            const nc = c + dc;
            if (dfs(nr, nc, wordIndex + 1)) {
                return true
            }

        }
        board[r][c] = temp;
        return false


    }

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (board[r][c] === word[0]) {
                if (dfs(r, c, 0)) {
                    return true
                }
            }
        }
    }
    return false
};