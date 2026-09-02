/**
 * LeetCode 15. 3Sum — Optimized (Sort + Two Pointers)
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];

    function solve(i) {
        // No room left for a valid (i, left, right) triple starting at i
        if (i >= n - 2) return;

        // Skip this value of i if it's the same as the previous i (avoids duplicate triplets)
        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }

        // Small optimizations possible thanks to sorted order — safe to skip entirely
        if (nums[i] > 0) return; // smallest number is already positive, no triplet can sum to 0

        let left = i + 1;
        let right = n - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                // Skip duplicate values for left and right to avoid duplicate triplets
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++; // sum too small — move left up to increase it
            } else {
                right--; // sum too big — move right down to decrease it
            }
        }

        solve(i + 1);
    }

    solve(0);
    return result;
};

module.exports = threeSum;
