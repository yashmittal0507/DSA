/**
 * LeetCode 238. Product of Array Except Self
 * Optimized Approach — Prefix and Suffix Products (Two-Pass)
 *
 * Pass 1: Left-to-right builds prefix products.
 * Pass 2: Right-to-left multiplies in suffix products.
 *
 * Time: O(N) | Space: O(1) (output array not counted)
 */
var productExceptSelf = function(nums) {
    const n = nums.length;
    const answer = new Array(n).fill(1);

    // Pass 1: Left-to-right — fill answer with prefix products
    let leftProduct = 1;
    for (let i = 0; i < n; i++) {
        answer[i] = leftProduct;
        leftProduct *= nums[i];
    }

    // Pass 2: Right-to-left — multiply in suffix products
    let rightProduct = 1;
    for (let i = n - 1; i >= 0; i--) {
        answer[i] *= rightProduct;
        rightProduct *= nums[i];
    }

    return answer;
};
