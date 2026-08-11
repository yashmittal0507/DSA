/**
 * Longest Palindromic Subsequence - Top-Down DP (Memoization)
 * Time: O(n²) | Space: O(n²)
 */
var longestPalindromeSubseq = function (s) {
  const strLen = s.length;
  let ans = 0;
  const memo = Array.from({ length: strLen }, () => new Array(strLen).fill(-1));


  const findLps = (startIndex, lastIndex) => {
    // base cases
    if (startIndex === lastIndex) {
      return 1
    }
    if (startIndex > lastIndex) {
      return 0
    }

    if (memo[startIndex][lastIndex] !== -1) {
      return memo[startIndex][lastIndex]
    }

    // There will be 2 scenarios
    //scenario 1: when strings match
    if (s[startIndex] === s[lastIndex]) {
      // now check for remaining substring
      ans = 2 + findLps(startIndex + 1, lastIndex - 1);
    }
    // Scenario 2: When strings do not match ,we can delete a character from front or last and try to check if its palindrome
    if (s[startIndex] !== s[lastIndex]) {
      ans = Math.max(findLps(startIndex + 1, lastIndex), findLps(startIndex, lastIndex - 1))
    }
    memo[startIndex][lastIndex] = ans
    return ans

  }

  return findLps(0, strLen - 1);

};