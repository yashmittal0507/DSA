/**
 * Leetcode 135. Candy — Brute Force
 * Repeatedly scan left-to-right and right-to-left, fixing violations
 * until no more remain.
 *
 * Time:  O(N²) — worst case O(N) iterations of O(N) scans
 * Space: O(N)  — candies array
 */
var candy = function(ratings) {
    const n = ratings.length;
    const candies = new Array(n).fill(1);

    let changed = true;

    while (changed) {
        changed = false;

        for (let i = 1; i < n; i++) {
            if (ratings[i] > ratings[i - 1] && candies[i] <= candies[i - 1]) {
                candies[i] = candies[i - 1] + 1;
                changed = true;
            }
        }

        for (let i = n - 2; i >= 0; i--) {
            if (ratings[i] > ratings[i + 1] && candies[i] <= candies[i + 1]) {
                candies[i] = candies[i + 1] + 1;
                changed = true;
            }
        }
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
