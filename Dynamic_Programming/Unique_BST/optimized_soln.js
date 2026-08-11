/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {
    let memo = new Array(n + 1).fill(-1);

    const solve = (nodesCount) => {

        //baseCase
        if (nodesCount <= 1) {
            return 1
        }
        if (memo[nodesCount] !== -1) {
            return memo[nodesCount]
        }
        let totalTrees = 0;
        for (let i = 1; i <= nodesCount; i++) {
            let noOfLeftSubtree = solve(i - 1);
            let noOfRightSubtree = solve(nodesCount - i);
            totalTrees += noOfLeftSubtree * noOfRightSubtree;

        }
        memo[nodesCount] = totalTrees
        return memo[nodesCount]
    }
    return solve(n)

};