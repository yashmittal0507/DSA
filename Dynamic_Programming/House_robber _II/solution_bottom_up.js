/* [Leetcode 213. House Robber II]
(https://leetcode.com/problems/house-robber-ii/description/)


Example 1:

Input: nums = [2,3,2]
Output: 3
Explanation: You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses.

Example 2:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.


Example 3:

Input: nums = [1,2,3]
Output: 3

// TC: o(n). SC: o(1) 
// solution 1
/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (houses) {
    const n = houses.length;

    if (n === 1) return houses[0];// if length is 1 output is one

    //Case 1 from start=0 to end = n-2 (including first house and excluding last house)
    const firstWay = calcMaxRobbery(0, n - 2, houses);

    //Case 2 from start=1 to end = n-1 (excluding first house and inscluding last house)
    const secondWay = calcMaxRobbery(1, n - 1, houses);

    return Math.max(firstWay, secondWay);
};


const calcMaxRobbery = (start, end, houses) => {
    let previous1 = 0;
    let previous2 = 0;
    for (let i = start; i <= end; i++) {
        let temp = previous1;
        const curr = Math.max(previous2 + houses[i], previous1);
        previous1 = curr;
        previous2 = temp;

    }
    return previous1
}
