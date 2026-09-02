/**
 * Leetcode 13. Roman to Integer
 * Optimized — Simple Comparison Rule
 *
 * If the current character's value is less than the next character's
 * value, subtract it. Otherwise, add it. Single pass, no pair lookups.
 *
 * Time: O(N)  |  Space: O(1)
 */

var romanToInt = function(s) {
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000
    };

    let result = 0;

    for (let i = 0; i < s.length; i++) {
        const currentVal = map[s[i]];
        const nextVal = map[s[i + 1]];

        if (nextVal && currentVal < nextVal) {
            result -= currentVal;
        } else {
            result += currentVal;
        }
    }

    return result;
};
