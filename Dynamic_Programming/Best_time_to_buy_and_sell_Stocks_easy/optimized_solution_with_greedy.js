/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    const n = prices.length;
    let result = 0;
    let minBuyPriceAtIndex = [];
    minBuyPriceAtIndex[0] = prices[0];
    for (let i = 1; i < n; i++) {
        minBuyPriceAtIndex[i] = Math.min(prices[i], minBuyPriceAtIndex[i - 1]);
        result = Math.max(result, prices[i] - minBuyPriceAtIndex[i])
    }
    return result
    // console.log(minBuyPriceAtIndex);
};

// Alternative Solution: Using min and max value (O(1) space)
var maxProfit = function (prices) {
    let minPriceStock = Infinity;
    let maxProfit = -1;

    for (let i = 0; i < prices.length; i++) {
        minPriceStock = Math.min(minPriceStock, prices[i]);
        maxProfit = Math.max(maxProfit, prices[i] - minPriceStock);
    }

    return maxProfit;
};