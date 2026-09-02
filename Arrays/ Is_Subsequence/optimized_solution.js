// LeetCode 392. Is Subsequence
// Optimized - Two Pointers, Recursive (Top-Down): O(n + m) time, O(m) space

var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    function solve(i, j) {
        // Every character of s has been matched in order
        if (i === n) return true;
        // We've run out of t before finishing s
        if (j === m) return false;

        if (s[i] === t[j]) {
            // Greedily take the match — it's never worse to take it as soon as it appears
            return solve(i + 1, j + 1);
        }
        // No match here, move ahead in t only
        return solve(i, j + 1);
    }

    return solve(0, 0);
};

// Optimized - Two Pointers, Iterative: O(n + m) time, O(1) space

var isSubsequenceIterative = function(s, t) {
    let i = 0; // pointer for s
    let j = 0; // pointer for t

    while (i < s.length && j < t.length) {
        if (s[i] === t[j]) {
            i++; // found a match, move to the next character we need from s
        }
        j++; // always move forward in t
    }

    // If i reached the end of s, every character was matched in order
    return i === s.length;
};

module.exports = { isSubsequence, isSubsequenceIterative };
