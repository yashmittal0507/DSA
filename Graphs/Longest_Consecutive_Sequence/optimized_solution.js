/**
 * 128. Longest Consecutive Sequence — Optimized (Hash Set)
 *
 * Approach:
 *   1. Put all numbers into a Set (O(1) lookups, removes duplicates)
 *   2. For each number, check if it's the START of a sequence (num - 1 not in set)
 *   3. If it IS a start, count forward (num+1, num+2, ...) until the chain breaks
 *   4. Track the maximum streak
 *
 * Key insight: Only start counting from sequence beginnings.
 *   Each number is visited at most twice (once in outer loop, once in counting),
 *   so the total work is O(n).
 *
 * Time:  O(n)
 * Space: O(n) — for the Set
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    // Build a Set for O(1) lookups (also removes duplicates)
    const numSet = new Set(nums);
    let longestStreak = 0;

    for (const num of numSet) {
        // Only start counting if this is the START of a sequence
        // (i.e., num - 1 does NOT exist in the set)
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStreak = 1;

            // Count how far the sequence goes forward
            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentStreak++;
            }

            longestStreak = Math.max(longestStreak, currentStreak);
        }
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
