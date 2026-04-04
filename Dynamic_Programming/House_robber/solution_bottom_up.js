/* [Leetcode 198. House Robber]
(https://leetcode.com/problems/house-robber/description/)


Example 1:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.
Example 2:

Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).
Total amount you can rob = 2 + 9 + 1 = 12.

*/

// TC: o(n). SC: o(n) 
// solution 1
var robSolution1 = function (nums) {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    // using bottom up approach with TC:o(n), SC:o(n) using a extra maxRobbery array
    var rob = function (houses) {
        let n = houses.length;
        let maxRobbery = [houses[0], Math.max(houses[0], houses[1])];// base cases

        for (let i = 2; i < n; i++) {
            maxRobbery[i] = Math.max(maxRobbery[i - 2] + houses[i], maxRobbery[i - 1])
        }
        return maxRobbery[n - 1]


    };
};


// TC: o(n). SC: o(1) // optimized extra space by removing extra array 
// Solution 2
var robSolution2 = function (houses) {
    let n = houses.length;
    if (n == 1) return houses[0];
    // Base case
    let p2 = houses[0];
    let p1 = Math.max(houses[0], houses[1]);

    for (let i = 2; i < n; i++) {
        curr = Math.max(houses[i] + p2, p1);
        let temp = p1;
        p1 = curr;
        p2 = temp;

    }
    return p1
};

// Solution 3 is without using base cases.

/**
 * @param {number[]} nums
 * @return {number}
 */
// using bottom up approach with TC:O(n), SC:O(1) but loop without any base case
var robSoution3 = function (houses) {
    let n = houses.length;
    let previous1 = 0; // this basically denotes maximum robbery done upto i-1
    let previous2 = 0;  // this basically denotes maximum robbery done upto i-2

    for (let i = 0; i < n; i++) {
        let temp = previous1;
        curr = Math.max(previous2 + houses[i], previous1);
        previous1 = curr;
        previous2 = temp;
    }
    return curr


};
