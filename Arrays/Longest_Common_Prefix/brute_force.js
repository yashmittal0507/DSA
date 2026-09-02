/**
 * Leetcode 14. Longest Common Prefix
 * Brute Force Approach — Shrink the Prefix
 *
 * Start with the entire first string as the prefix.
 * For each other string, shrink the prefix by removing the last character
 * until the string starts with the prefix.
 *
 * Time: O(S) where S = sum of all characters, worst case O(N × M²)
 * Space: O(M) where M = length of first string
 */

var longestCommonPrefix = function(strs) {
    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, prefix.length - 1);
            if (prefix === "") return "";
        }
    }

    return prefix;
};

// Test cases
console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"]));     // ""
