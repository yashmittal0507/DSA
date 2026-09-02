/**
 * Leetcode 169. Majority Element — Optimized (Boyer-Moore Voting Algorithm)
 *
 * Approach:
 *   Maintain a candidate and a count. For each element:
 *   - If count is 0, pick the current element as the new candidate.
 *   - If the element matches the candidate, increment count.
 *   - Otherwise, decrement count.
 *   The majority element always survives because it appears > n/2 times.
 *
 * Time:  O(n) — single pass through the array
 * Space: O(1) — only two variables used
 */
var majorityElement = function (nums) {
    let candidate = nums[0];
    let count = 0;

    for (const num of nums) {
        if (count === 0) {
            candidate = num;
        }

        if (num === candidate) {
            count++;
        } else {
            count--;
        }
    }

    return candidate;
};
