/**
 * LeetCode 125 - Valid Palindrome
 * Optimized Approach: Two Pointers (In-Place)
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
var isPalindrome = function(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (!isAlphanumeric(s[left])) {
            left++;
            continue;
        }
        if (!isAlphanumeric(s[right])) {
            right--;
            continue;
        }

        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};

function isAlphanumeric(char) {
    const c = char.toLowerCase();
    return (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
}
