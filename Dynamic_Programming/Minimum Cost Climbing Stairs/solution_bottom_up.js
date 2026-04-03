/* [Leetcode 746. Minimum Cost Climbing Stairs]
(https://leetcode.com/problems/min-cost-climbing-stairs/description/?envType=problem-list-v2&envId=dynamic-programming)


Example 1:

Input: cost = [10,15,20]
Output: 15
Explanation: You will start at index 1.
- Pay 15 and climb two steps to reach the top.
The total cost is 15.
Example 2:

Input: cost = [1,100,1,1,1,100,1,1,100,1]
Output: 6
Explanation: You will start at index 0.
- Pay 1 and climb two steps to reach index 2.
- Pay 1 and climb two steps to reach index 4.
- Pay 1 and climb two steps to reach index 6.
- Pay 1 and climb one step to reach index 7.
- Pay 1 and climb two steps to reach index 9.
- Pay 1 and climb one step to reach the top.
The total cost is 6.

*/

/**
 * @param {number[]} cost
 * @return {number}
 */
var minCostClimbingStairs = function (cost) {
    let n = cost.length;
    const minimumCostDP = [0, 0] // base case consists of minimum cost of reaching 0 and 1;
    for (let i = 2; i <= n; i++) { // since we need to reach top of the floor which comes after the last element in the cost array so we have to iterate upto n instead of <n
        minimumCostDP[i] = Math.min(minimumCostDP[i - 1] + cost[i - 1], minimumCostDP[i - 2] + cost[i - 2])
    }
    console.log(minimumCostDP);
    return minimumCostDP[n];
};