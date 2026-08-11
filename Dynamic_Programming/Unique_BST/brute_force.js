/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {

    const solve = (nodesCount) => {

        //baseCase
        if (nodesCount <= 1) {
            return 1
        }
        let totalTrees = 0;
        for (let i = 1; i <= nodesCount; i++) {
            let noOfLeftSubtree = solve(i - 1);
            let noOfRightSubtree = solve(nodesCount - i);
            totalTrees += noOfLeftSubtree * noOfRightSubtree;

        }
        return totalTrees
    }
    return solve(n)

};