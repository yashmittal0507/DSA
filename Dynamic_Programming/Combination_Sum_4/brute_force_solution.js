/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var combinationSum4 = function (nums, target) {
    const solve = (remainingAmount) => {
        if (remainingAmount === 0) return 1
        if (remainingAmount < 0) return 0

        let ways = 0
        for (const num of nums) {
            ways += solve(remainingAmount - num)
        }
        return ways
    }

    return solve(target)



};