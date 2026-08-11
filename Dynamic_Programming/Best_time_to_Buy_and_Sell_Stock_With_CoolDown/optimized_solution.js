/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let n = prices.length;
    let memo = Array.from({ length: n }, () => new Array(2).fill(-1));

    const solve = (index, holding) => {
        // holding can have two values 0 or 1
        // 0 means currently we don't hold a stock
        // 1 means we are holding a stock

        if (index >= n) {
            // base case
            return 0
        }
        if (memo[index][holding] !== -1) {
            return memo[index][holding]
        }
        if (!holding) {
            // this is buying block
            let buy = -prices[index] + solve(index + 1, 1);
            let rest = solve(index + 1, 0); // means we are not buying and moving to next day
            memo[index][holding] = Math.max(buy, rest);
            return memo[index][holding];


        }
        else {
            // this is the selling block
            let sell = prices[index] + solve(index + 2, 0);
            let rest = solve(index + 1, 1); // means we have decided not to sell
            memo[index][holding] = Math.max(sell, rest);
            return memo[index][holding]
        }
    }

    //initially we buy from day 0

    return solve(0, 0)
};