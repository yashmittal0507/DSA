/**
 * 128. Longest Consecutive Sequence — Brute Force (Sort + Scan)
 *
 * Approach:
 *   1. Sort the array
 *   2. Walk through and count consecutive streaks (skip duplicates)
 *   3. Track the maximum streak
 *
 * Time:  O(n log n) — due to sorting
 * Space: O(1) — in-place sort (ignoring sort internals)
 *
 * NOTE: This does NOT meet the O(n) requirement from the problem.
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    // Sort numerically (JS default sort is lexicographic!)
    nums.sort((a, b) => a - b);

    let longestStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] === nums[i - 1]) {
            // Duplicate — skip it, doesn't affect the streak
            continue;
        } else if (nums[i] === nums[i - 1] + 1) {
            // Consecutive — extend the streak
            currentStreak++;
        } else {
            // Gap — streak is broken, restart
            currentStreak = 1;
        }

        longestStreak = Math.max(longestStreak, currentStreak);
    }

    return longestStreak;
};

// --- Tests ---
console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));       // Expected: 4
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])); // Expected: 9
console.log(longestConsecutive([]));                             // Expected: 0
console.log(longestConsecutive([1]));                            // Expected: 1
console.log(longestConsecutive([7, 7, 7]));                     // Expected: 1
console.log(longestConsecutive([-3, -2, -1, 0]));               // Expected: 4
