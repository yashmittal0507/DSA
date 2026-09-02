/**
 * Leetcode 13. Roman to Integer
 * Brute Force — Explicit Pair Matching
 *
 * Store all 7 single values + 6 subtraction pairs in a map.
 * Check two characters at a time; if it's a known pair, add the
 * pair value and skip both characters. Otherwise add the single value.
 *
 * Time: O(N)  |  Space: O(1)
 */

var romanToInt = function(s) {
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000,
        'IV': 4, 'IX': 9, 'XL': 40, 'XC': 90,
        'CD': 400, 'CM': 900
    };

    let result = 0;
    let i = 0;

    while (i < s.length) {
        if (i + 1 < s.length && map[s.substring(i, i + 2)] !== undefined) {
            result += map[s.substring(i, i + 2)];
            i += 2;
        } else {
            result += map[s[i]];
            i += 1;
        }
    }

    return result;
};
