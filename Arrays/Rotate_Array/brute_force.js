/**
 * Leetcode 189. Rotate Array
 * Brute Force Approach — Extra Array
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

var rotate = function (nums, k) {
    const n = nums.length;
    k = k % n;

    if (k === 0) return;

    const temp = new Array(n);

    for (let i = 0; i < k; i++) {
        temp[i] = nums[n - k + i];
    }

    for (let i = 0; i < n - k; i++) {
        temp[k + i] = nums[i];
    }

    for (let i = 0; i < n; i++) {
        nums[i] = temp[i];
    }
};
