/**
 * Leetcode 189. Rotate Array
 * Optimized Approach — Reverse Algorithm
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

var rotate = function (nums, k) {
    const n = nums.length;
    k = k % n;

    if (k === 0) return;

    function reverse(start, end) {
        while (start < end) {
            [nums[start], nums[end]] = [nums[end], nums[start]];
            start++;
            end--;
        }
    }

    reverse(0, n - 1);
    reverse(0, k - 1);
    reverse(k, n - 1);
};
