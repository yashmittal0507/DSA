/*
Coin Change II:
https://leetcode.com/problems/coin-change-ii/description/

Example 1:

Input: amount = 5, coins = [1,2,5]
Output: 4
Explanation: there are four ways to make up the amount:
5=5
5=2+2+1
5=2+1+1+1
5=1+1+1+1+1
Example 2:

Input: amount = 3, coins = [2]
Output: 0
Explanation: the amount of 3 cannot be made up just with coins of 2.
Example 3:

Input: amount = 10, coins = [10]
Output: 1
*/

// Optimized solution using DP (Top-Down Memoization)

/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
    let n = coins.length;
    // Use 2D array instead of Map — array lookups are much faster in JS
    // memo[remAmount][startCoin] = number of combinations (or -1 if not computed yet)
    let memo = Array.from({ length: amount + 1 }, () => new Array(n).fill(-1));

    const noOfUniqueCombinations = (remAmount, startCoin) => {
        if (remAmount === 0) return 1 // we have got a valid combination of coins;
        if (remAmount < 0) return 0 // no valid combination of coins exist

        // check if we have already computed this before
        if (memo[remAmount][startCoin] !== -1) return memo[remAmount][startCoin];

        let combinations = 0;
        for (let i = startCoin; i < n; i++) {
            combinations += noOfUniqueCombinations(remAmount - coins[i], i)
        }

        // store the result in cache before returning
        memo[remAmount][startCoin] = combinations;
        return combinations

    }
    // we are passing the second argument as the index of the coin in coins array since we want to limit the coins used to calculate the remaining amount in order to find unique combinations of coins
    return noOfUniqueCombinations(amount, 0)
};

console.log(change(5, [1, 2, 5])) // 4
console.log(change(3, [2]))       // 0
console.log(change(10, [10]))     // 1