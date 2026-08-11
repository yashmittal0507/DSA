/**
 * Longest Palindromic Subsequence - Brute Force (Recursion)
 * Time: O(2^n) | Space: O(n)
 */
var longestPalindromeSubseq = function (s) {
  return lps(s, 0, s.length - 1);
};

function lps(s, i, j) {
  if (i > j) return 0;
  if (i === j) return 1;

  if (s[i] === s[j]) {
    return 2 + lps(s, i + 1, j - 1);
  } else {
    return Math.max(lps(s, i + 1, j), lps(s, i, j - 1));
  }
}
