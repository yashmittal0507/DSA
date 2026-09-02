/**
 * Leetcode 58. Length of Last Word
 * Optimized Approach — Backward Scan
 *
 * Start from the end of the string, skip trailing spaces,
 * then count characters until we hit a space or the start.
 *
 * Time: O(N) — single backward pass
 * Space: O(1) — only two integer variables
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let i = s.length - 1;
    let length = 0;

    // Skip trailing spaces
    while (i >= 0 && s[i] === ' ') {
        i--;
    }

    // Count characters of the last word
    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }

    return length;
};

// Test cases
console.log(lengthOfLastWord("Hello World"));                  // 5
console.log(lengthOfLastWord("   fly me   to   the moon  ")); // 4
console.log(lengthOfLastWord("luffy is still joyboy"));        // 6
