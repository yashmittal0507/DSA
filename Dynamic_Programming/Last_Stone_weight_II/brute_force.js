/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeightII = function (stones) {
    const n = stones.length;
    let currentSum = 0;

    const solve = (index, currSum) => {
        if (index === n) {
            return Math.abs(currSum)
        }
        const add = solve(index + 1, currSum + stones[index]);
        const sub = solve(index + 1, currSum - stones[index]);
        return Math.min(add, sub)
    }

    return solve(0, currentSum);
};