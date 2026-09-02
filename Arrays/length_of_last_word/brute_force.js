/**
 * Leetcode 58. Length of Last Word
 * Brute Force Approach — Split and Filter
 *
 * Split the string by spaces, filter out empty strings,
 * and return the length of the last word.
 *
 * Time: O(N) — split scans entire string
 * Space: O(N) — array stores all words
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    const words = s.split(' ').filter(word => word.length > 0);
    return words[words.length - 1].length;
};

// Test cases
console.log(lengthOfLastWord("Hello World"));                  // 5
console.log(lengthOfLastWord("   fly me   to   the moon  ")); // 4
console.log(lengthOfLastWord("luffy is still joyboy"));        // 6
