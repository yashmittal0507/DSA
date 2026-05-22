/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
    let totalSum = 0;
    let n = nums.length;
    totalSum = nums.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    let ans = []
    if (totalSum % 2 !== 0) {
        return false
    }
    const target = totalSum / 2
    const memo = Array.from({ length: n }, () => new Array(target + 1).fill(-1))

    const canFindSubset = (index, remaining) => {
        if (remaining === 0) return true;
        if (remaining < 0 || index >= nums.length) return false;

        if (memo[index][remaining] != -1) {
            return memo[index][remaining]
        }

        // if we want to include then we will consider the num at that index for calculating remaining
        let include = canFindSubset(index + 1, remaining - nums[index]);
        let exclude = canFindSubset(index + 1, remaining);
        memo[index][remaining] = include || exclude
        return include || exclude // whichever path yields us a subset

    }

    return canFindSubset(0, target)

};