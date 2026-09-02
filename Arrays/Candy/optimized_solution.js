/**
 * Leetcode 135. Candy — Optimized (Two-Pass Greedy)
 * Left-to-right pass handles left-neighbor constraints.
 * Right-to-left pass handles right-neighbor constraints.
 * Taking max() satisfies both simultaneously.
 *
 * Time:  O(N) — two passes through the array
 * Space: O(N) — candies array
 */
var candy = function(ratings) {
    const n = ratings.length;
    const candies = new Array(n).fill(1);

    // Left-to-right pass: satisfy left neighbor constraint
    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            candies[i] = candies[i - 1] + 1;
        }
    }

    // Right-to-left pass: satisfy right neighbor constraint
    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            candies[i] = Math.max(candies[i], candies[i + 1] + 1);
        }
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
