/**
 * 80. Remove Duplicates from Sorted Array II — Brute Force
 *
 * Approach: Use a hashmap to count frequencies, cap each at 2,
 * then rebuild the array from the capped frequency map.
 *
 * TC: O(n) | SC: O(n)
 */

var removeDuplicates = function (nums) {
    const freq = {};

    // Step 1: Count frequency of each element
    for (const num of nums) {
        freq[num] = (freq[num] || 0) + 1;
    }

    // Step 2: Cap each frequency at 2
    for (const key in freq) {
        if (freq[key] > 2) {
            freq[key] = 2;
        }
    }

    // Step 3: Rebuild the array using capped frequencies
    let k = 0;
    for (const key in freq) {
        const count = freq[key];
        for (let i = 0; i < count; i++) {
            nums[k] = Number(key);
            k++;
        }
    }

    return k;
};
