/**
 * Leetcode 14. Longest Common Prefix
 * Optimized Approach — Vertical (Column-by-Column) Scanning
 *
 * Compare characters column by column across all strings.
 * Stop at the first mismatch or when any string runs out of characters.
 *
 * Time: O(S) where S = sum of all characters, practically O(N × P) where P = prefix length
 * Space: O(1)
 */

var longestCommonPrefix = function(strs) {
    for (let i = 0; i < strs[0].length; i++) {
        const char = strs[0][i];

        for (let j = 1; j < strs.length; j++) {
            if (i >= strs[j].length || strs[j][i] !== char) {
                return strs[0].slice(0, i);
            }
        }
    }

    return strs[0];
};

// Test cases
console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"]));     // ""
