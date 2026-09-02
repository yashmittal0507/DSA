/**
 * 80. Remove Duplicates from Sorted Array II — Optimized (Two Pointer)
 *
 * Approach: Use a write pointer `k` starting at 2. For each element
 * from index 2 onwards, compare it with nums[k - 2]. If different,
 * it's safe to include (won't create a 3rd duplicate).
 *
 * TC: O(n) | SC: O(1)
 */

var removeDuplicates = function (nums) {
    const n = nums.length;

    if (n <= 2) return n;

    let k = 2;

    for (let i = 2; i < n; i++) {
        if (nums[i] !== nums[k - 2]) {
            nums[k] = nums[i];
            k++;
        }
    }

    return k;
};
