// LeetCode 11. Container With Most Water
// Brute Force - Recursive: checks every pair (i, j), i < j
// Time: O(n^2), Space: O(n^2) due to the unbroken recursive call chain

var maxArea = function(height) {
    const n = height.length;

    function solve(i, j) {
        // No more valid first index left to try
        if (i === n - 1) return 0;

        // Checked every second index for this i — move to the next i
        if (j === n) return solve(i + 1, i + 2);

        const width = j - i;
        const area = Math.min(height[i], height[j]) * width;

        // Keep whichever is bigger: this pair's area, or the best from every later pair
        return Math.max(area, solve(i, j + 1));
    }

    return solve(0, 1);
};

// Brute Force - Iterative (Nested Loops)
// Time: O(n^2), Space: O(1)

var maxAreaIterative = function(height) {
    const n = height.length;
    let best = 0;

    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            const width = j - i;
            const area = Math.min(height[i], height[j]) * width;
            best = Math.max(best, area);
        }
    }

    return best;
};

module.exports = { maxArea, maxAreaIterative };
