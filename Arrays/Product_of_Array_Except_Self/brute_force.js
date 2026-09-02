/**
 * LeetCode 238. Product of Array Except Self
 * Brute Force Approach — Nested Loop
 *
 * For each index, multiply all other elements.
 *
 * Time: O(N²) | Space: O(1) (output array not counted)
 */
var productExceptSelf = function(nums) {
    const n = nums.length;
    const answer = new Array(n).fill(1);

    for (let i = 0; i < n; i++) {
        let product = 1;
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                product *= nums[j];
            }
        }
        answer[i] = product;
    }

    return answer;
};
