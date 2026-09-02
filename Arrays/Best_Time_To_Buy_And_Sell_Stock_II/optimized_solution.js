/**
 * LeetCode 122 - Best Time to Buy and Sell Stock II
 * Optimized: Greedy (Sum of Consecutive Gains)
 *
 * Add every upward price movement to profit.
 * Time: O(n) | Space: O(1)
 */
var maxProfit = function (prices) {
    let profit = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) {
            profit += prices[i] - prices[i - 1];
        }
    }

    return profit;
};
