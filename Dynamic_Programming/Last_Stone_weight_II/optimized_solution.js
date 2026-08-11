/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeightII = function (stones) {
    const n = stones.length;
    let currentSum = 0;
    let memo = new Map();

    const solve = (index, currSum) => {
        if (index === n) {
            return Math.abs(currSum)
        }
        const key = `${index}-${currSum}`;
        if (memo.has(key)) {
            return memo.get(key);
        }
        const add = solve(index + 1, currSum + stones[index]);
        const sub = solve(index + 1, currSum - stones[index]);
        const result = Math.min(add, sub);
        memo.set(key, result);
        return result
    }

    return solve(0, currentSum);
};