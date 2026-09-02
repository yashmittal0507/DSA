/**
 * LeetCode 6 - Zigzag Conversion
 * Optimized Approach: Direct Index Calculation
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

var convert = function (s, numRows) {
    if (numRows === 1 || numRows >= s.length) return s;

    let result = "";
    let cycleLen = 2 * numRows - 2;

    for (let row = 0; row < numRows; row++) {
        for (let j = row; j < s.length; j += cycleLen) {
            result += s[j];

            let diagIdx = j + cycleLen - 2 * row;
            if (row > 0 && row < numRows - 1 && diagIdx < s.length) {
                result += s[diagIdx];
            }
        }
    }

    return result;
};

// Test cases
console.log(convert("PAYPALISHIRING", 3)); // "PAHNAPLSIIGYIR"
console.log(convert("PAYPALISHIRING", 4)); // "PINALSIGYAHRPI"
console.log(convert("A", 1));              // "A"
