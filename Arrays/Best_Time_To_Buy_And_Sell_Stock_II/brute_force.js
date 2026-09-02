/**
 * LeetCode 122 - Best Time to Buy and Sell Stock II
 * Brute Force: Recursion with Memoization
 *
 * At each day, decide to buy/sell/skip. Memoize on (day, canBuy).
 * Time: O(n) | Space: O(n)
 */
var maxProfit = function (prices) {
    const n = prices.length;
    const dp = Array.from({ length: n }, () => new Array(2).fill(-1));

    function solve(index, canBuy) {
        if (index >= n) return 0;

        if (dp[index][canBuy] !== -1) return dp[index][canBuy];

        let profit;

        if (canBuy) {
            const buy = -prices[index] + solve(index + 1, 0);
            const skip = solve(index + 1, 1);
            profit = Math.max(buy, skip);
        } else {
            const sell = prices[index] + solve(index + 1, 1);
            const skip = solve(index + 1, 0);
            profit = Math.max(sell, skip);
        }

        dp[index][canBuy] = profit;
        return profit;
    }

    return solve(0, 1);
};
