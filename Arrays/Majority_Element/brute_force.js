/**
 * Leetcode 169. Majority Element — Brute Force (Hashmap Counting)
 *
 * Approach:
 *   Count the frequency of each element using a hashmap.
 *   Return the element whose count exceeds ⌊n/2⌋.
 *
 * Time:  O(n) — single pass through the array
 * Space: O(n) — hashmap stores up to n unique keys
 */
var majorityElement = function (nums) {
    const n = nums.length;
    const freq = {};
    const threshold = Math.floor(n / 2);

    for (const num of nums) {
        freq[num] = (freq[num] || 0) + 1;

        if (freq[num] > threshold) {
            return num;
        }
    }
};
