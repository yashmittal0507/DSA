/**
 * LeetCode 125 - Valid Palindrome
 * Brute Force Approach: Clean & Reverse
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
var isPalindrome = function(s) {
    let cleaned = "";

    for (let i = 0; i < s.length; i++) {
        const char = s[i].toLowerCase();
        if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
            cleaned += char;
        }
    }

    const reversed = cleaned.split("").reverse().join("");

    return cleaned === reversed;
};
