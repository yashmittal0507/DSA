// LeetCode 167. Two Sum II - Input Array Is Sorted
// Brute Force - Recursive: checks every pair (i, j), i < j
// Time: O(n^2), Space: O(n^2) due to the unbroken recursive call chain

var twoSum = function(numbers, target) {
    const n = numbers.length;

    function solve(i, j) {
        // No more valid first index left to try
        if (i === n - 1) return [];

        // Checked every second index for this i — move to the next i
        if (j === n) return solve(i + 1, i + 2);

        if (numbers[i] + numbers[j] === target) {
            return [i + 1, j + 1]; // convert to 1-indexed positions
        }

        // Not a match, check the next pair
        return solve(i, j + 1);
    }

    return solve(0, 1);
};

// Brute Force - Iterative (Nested Loops)
// Time: O(n^2), Space: O(1)

var twoSumIterative = function(numbers, target) {
    const n = numbers.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            if (numbers[i] + numbers[j] === target) {
                return [i + 1, j + 1];
            }
        }
    }

    return [];
};

module.exports = { twoSum, twoSumIterative };
