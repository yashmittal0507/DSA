
// example1  s = "aaaaa";
// example2   s = "racecar"
/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
    const n = s.length;
    let longestPalindromeSubstring = [0, 0];
    const dp = Array.from({ length: n }, () => Array(n).fill(false)); // creating a 2d array to store whether the corresponding substring is palindrome or not in true or false format;

    // for the substring of length 1 ; base case 1
    for (let i = 0; i < n; i++) {
        let j = i;
        dp[i][j] = true;
        // for the substring of length 2; base case 2
        if (i < n - 1 && s[i] === s[i + 1]) {
            dp[i][i + 1] = true;
            longestPalindromeSubstring = [i, i + 1];
        }
    }

    // for substrings of length >=3
    for (let strLen = 3; strLen <= n; strLen++) {
        for (let i = 0; i <= n - strLen; i++) {
            let j = i + strLen - 1;
            // Comparing the first and last characters of the string and if the remaining middle  substring is already a palindrome so the entire string is palindrome
            if (s[i] === s[j] && dp[i + 1][j - 1]) {
                dp[i][j] = true;
                longestPalindromeSubstring = [i, j];

            }
        }
    }
    return s.substring(longestPalindromeSubstring[0], longestPalindromeSubstring[1] + 1);
};