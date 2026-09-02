// LeetCode 392. Is Subsequence
// Brute Force - Recursion with Memoization: O(n * m) time, O(n * m) space

var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;
    // memo[i][j] caches the answer for solve(i, j); undefined means "not computed yet"
    const memo = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(undefined));

    function solve(i, j) {
        if (i === n) return true;
        if (j === m) return false;
        if (memo[i][j] !== undefined) return memo[i][j];

        let result;
        if (s[i] === t[j]) {
            // Take this match, or skip this character of t and keep looking
            result = solve(i + 1, j + 1) || solve(i, j + 1);
        } else {
            result = solve(i, j + 1);
        }

        memo[i][j] = result;
        return result;
    }

    return solve(0, 0);
};

// Brute Force - Iterative (Bottom-Up Tabulation): O(n * m) time, O(n * m) space

var isSubsequenceIterative = function(s, t) {
    const n = s.length;
    const m = t.length;

    // dp[i][j] = true if s[i:] can be found as a subsequence within t[j:]
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(false));

    // Base case: an empty s (i === n) is always a subsequence, no matter what's left of t
    for (let j = 0; j <= m; j++) {
        dp[n][j] = true;
    }

    // Fill the table from the bottom-right corner upward
    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {
            if (s[i] === t[j]) {
                // Take this match, or skip it and look further in t
                dp[i][j] = dp[i + 1][j + 1] || dp[i][j + 1];
            } else {
                // Characters differ, we can only skip ahead in t
                dp[i][j] = dp[i][j + 1];
            }
        }
    }

    return dp[0][0];
};

module.exports = { isSubsequence, isSubsequenceIterative };
