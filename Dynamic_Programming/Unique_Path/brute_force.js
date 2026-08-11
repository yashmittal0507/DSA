// Unique Paths - Brute Force (Simple Recursion)
// Time: O(2^(m+n)) | Space: O(m+n)

var uniquePaths = function (m, n) {
    const dir = [[1, 0], [0, 1]];

    const gridTraversal = (i, j) => {
        if (i >= m || j >= n) {
            return 0
        }
        if (i === m - 1 && j === n - 1) {
            return 1
        }

        let noOfPaths = 0;
        for (let [r, c] of dir) {
            let nr = i + r;
            let nc = j + c;
            noOfPaths += gridTraversal(nr, nc);
        }
        return noOfPaths

    }
    return gridTraversal(0, 0)

};

// Test
console.log(uniquePaths(3, 7)); // 28
console.log(uniquePaths(3, 2)); // 3


uniquePaths