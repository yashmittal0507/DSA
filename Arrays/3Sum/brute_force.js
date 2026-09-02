/**
 * LeetCode 15. 3Sum — Brute Force
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b); // sort so duplicate triplets sit next to each other
    const result = [];

    function solve(i) {
        // No room left for a valid (i, j, k) triple starting at i
        if (i >= n - 2) return;

        // Skip this value of i if it's the same as the previous i (avoids duplicate triplets)
        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }

        for (let j = i + 1; j < n - 1; j++) {
            // Skip this value of j if it's the same as the previous j (avoids duplicate triplets)
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;

            for (let k = j + 1; k < n; k++) {
                // Skip this value of k if it's the same as the previous k (avoids duplicate triplets)
                if (k > j + 1 && nums[k] === nums[k - 1]) continue;

                if (nums[i] + nums[j] + nums[k] === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
            }
        }

        solve(i + 1);
    }

    solve(0);
    return result;
};

module.exports = threeSum;
