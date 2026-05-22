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

// brute solution without DPs

/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
    let n = coins.length;

    const noOfUniqueCombinations = (remAmount, startCoin) => {
        if (remAmount === 0) return 1 // we have got a valid combination of coins;
        if (remAmount < 0) return 0 // no valid combination of coins exist
        let combinations = 0;
        for (let i = startCoin; i < n; i++) {
            combinations += noOfUniqueCombinations(remAmount - coins[i], i)
        }
        return combinations

    }
    // we are passing the second argument as the index of the coin in coins array since we want to limit the coins used to calculate the remaining amount in order to find unique combinations of coins
    return noOfUniqueCombinations(amount, 0)
};


console.log(coinChange([2, 5], 14))