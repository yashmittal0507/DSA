/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
    let sum = 0
    const n = nums.length;
    const memo = new Map()
    const solve = (i, currentSum) => {
        // base case
        if (i === n) {
            //this means we have completed the traversal of nums array
            if (currentSum === target) {
                return 1 // means we found one way of reaching target
            }
            else
                return 0 // means we found no way of reaching target

        }
        const key = `${i}-${currentSum}`
        if (memo.has(key)) {
            return memo.get(key)
        }

        // two scenarios
        let add = solve(i + 1, currentSum + nums[i]);
        let sub = solve(i + 1, currentSum - nums[i]);
        const result = add + sub;
        memo.set(key, result)
        return add + sub


    }

    return solve(0, sum)
};