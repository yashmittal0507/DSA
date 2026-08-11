/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {

    let memo = Array.from({ length: m }, () => new Array(n).fill(-1));


    const dir = [[1, 0], [0, 1]];

    const gridTraversal = (i, j) => {
        if (i >= m || j >= n) {
            return 0
        }
        if (i === m - 1 && j === n - 1) {
            return 1
        }
        if (memo[i][j] !== -1) {
            return memo[i][j]
        }
        let noOfPaths = 0;
        for (let [r, c] of dir) {
            nr = i + r;
            nc = j + c;


            noOfPaths += gridTraversal(nr, nc);
            memo[i][j] = noOfPaths


        }
        return noOfPaths

    }
    return gridTraversal(0, 0)


};