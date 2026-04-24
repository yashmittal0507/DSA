/*
[Leetcode 91. Decode Ways](https://leetcode.com/problems/decode-ways/description/)

Encoding: 'A' -> "1", 'B' -> "2", ..., 'Z' -> "26"
Given a digit string s, count the number of ways to decode it.

Example 1: s = "12"  -> 2   ("AB" or "L")
Example 2: s = "226" -> 3   ("BZ", "VF", "BBF")
Example 3: s = "06"  -> 0   (leading zero is invalid)
*/


/**
 * Bottom-up DP (Tabulation)
 *
 * dp[i] = number of ways to decode the first i characters of s.
 *
 * Transition: for each i from 2..n
 *   - one-digit decode: if s[i-1] is '1'..'9'  -> dp[i] += dp[i-1]
 *   - two-digit decode: if s[i-2..i-1] is 10..26 -> dp[i] += dp[i-2]
 *
 * Base cases:
 *   dp[0] = 1  (empty prefix: one "do nothing" way)
 *   dp[1] = s[0] === '0' ? 0 : 1
 *
 * TC: O(n)   SC: O(n)
 *
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
    const n = s.length;
    if (n === 0 || s[0] === '0') return 0;

    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        const oneDigit = Number(s.substring(i - 1, i));   // s[i-1]
        const twoDigit = Number(s.substring(i - 2, i));   // s[i-2..i-1]

        if (oneDigit >= 1 && oneDigit <= 9) {
            dp[i] += dp[i - 1];
        }
        if (twoDigit >= 10 && twoDigit <= 26) {
            dp[i] += dp[i - 2];
        }
    }

    return dp[n];
};


/**
 * Space-optimized bottom-up — only the last two dp values are ever used.
 *
 * TC: O(n)   SC: O(1)
 */
var numDecodingsOptimized = function (s) {
    const n = s.length;
    if (n === 0 || s[0] === '0') return 0;

    let prev2 = 1; // dp[i-2]
    let prev1 = 1; // dp[i-1]

    for (let i = 2; i <= n; i++) {
        let curr = 0;
        const oneDigit = Number(s.substring(i - 1, i));
        const twoDigit = Number(s.substring(i - 2, i));

        if (oneDigit >= 1 && oneDigit <= 9) curr += prev1;
        if (twoDigit >= 10 && twoDigit <= 26) curr += prev2;

        prev2 = prev1;
        prev1 = curr;
    }

    return prev1;
};
