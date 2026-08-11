/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    const n = prices.length;
    let result = 0;
    // loop runs upto n-2,since what we buy we have to sell the same or next day,so we can buy only 
    // upto second last element and have to sell it the next day
    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            let profit = prices[j] - prices[i];
            result = Math.max(result, profit)
        }
    }
    return result
};