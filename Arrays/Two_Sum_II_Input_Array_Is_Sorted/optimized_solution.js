// LeetCode 167. Two Sum II - Input Array Is Sorted
// Optimized - Two Pointers, Recursive (Top-Down)
// Time: O(n), Space: O(n) due to the recursive call chain

var twoSum = function(numbers, target) {
    function solve(left, right) {
        if (left >= right) return []; // won't happen given the guaranteed solution

        const sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum < target) {
            // Sum too small — only a bigger number on the left side can help
            return solve(left + 1, right);
        } else {
            // Sum too large — only a smaller number on the right side can help
            return solve(left, right - 1);
        }
    }

    return solve(0, numbers.length - 1);
};

// Optimized - Two Pointers, Iterative
// Time: O(n), Space: O(1)

var twoSumIterative = function(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        const sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
};

module.exports = { twoSum, twoSumIterative };
