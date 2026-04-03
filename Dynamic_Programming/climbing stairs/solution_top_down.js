/*
[Leetcode 70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/description/?envType=problem-list-v2&envId=dynamic-programming)    


/**
 * @param {number} n
 * @return {number}
 */
// solving using top down approach(Memomization approach)

let dp = {};
var climbStairs = function (n) {
    if (n == 1 || n == 0) {
        return 1
    }

    if (!dp[n]) {
        dp[n] = climbStairs(n - 1) + climbStairs(n - 2);
    }
    return dp[n]

};
