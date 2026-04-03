/*
[Leetcode 70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/description/?envType=problem-list-v2&envId=dynamic-programming)


/**
 * @param {number} n
 * @return {number}
 */
// solving using bottom up approach(tabulation approach)



/**
 * @param {number} n
 * @return {number}
 */
// Bottom up approach
var climbStairs = function (n) {
    let distinctWays = [1, 1] // assigning the base cases as to reach 0 stair also only 1 way is there ;

    for (let i = 2; i <= n; i++) {
        distinctWays[i] = distinctWays[i - 1] + distinctWays[i - 2];
    }
    return distinctWays[n]
};