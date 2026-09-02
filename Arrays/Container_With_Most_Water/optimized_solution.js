// LeetCode 11. Container With Most Water
// Optimized - Two Pointers, Recursive (Top-Down)
// Time: O(n), Space: O(n) due to the recursive call chain

var maxArea = function(height) {
    function solve(left, right) {
        if (left >= right) return 0;

        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;

        if (height[left] <= height[right]) {
            // left is the limiting (shorter or equal) side — it can never do
            // better paired with anything closer than `right`, so retire it
            return Math.max(area, solve(left + 1, right));
        } else {
            // right is the limiting side — retire it instead
            return Math.max(area, solve(left, right - 1));
        }
    }

    return solve(0, height.length - 1);
};

// Optimized - Two Pointers, Iterative
// Time: O(n), Space: O(1)

var maxAreaIterative = function(height) {
    let left = 0;
    let right = height.length - 1;
    let best = 0;

    while (left < right) {
        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;
        best = Math.max(best, area);

        if (height[left] <= height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return best;
};

module.exports = { maxArea, maxAreaIterative };
