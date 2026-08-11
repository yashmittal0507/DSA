/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
    const n = nums.length;

    const solve = (i, currentSum) => {
        // BASE CASE: we've assigned +/- to all elements
        // If current running sum equals target, we found 1 valid expression
        // Otherwise, this path contributes 0 valid expressions
        if (i === n) {
            return currentSum === target ? 1 : 0;
        }

        // CHOICE 1: Add nums[i] to the current sum
        let add = solve(i + 1, currentSum + nums[i]);

        // CHOICE 2: Subtract nums[i] from the current sum
        let sub = solve(i + 1, currentSum - nums[i]);

        // Total ways = ways from adding + ways from subtracting
        return add + sub;
    };

    return solve(0, 0);
};
