// Function to find maximum profit with cooldown using simple recursion (brute force)
// Parameter: prices = array of stock prices for each day
var maxProfit = function (prices) {

    // Total number of days
    let n = prices.length;

    // Helper function: finds max profit from day i onwards
    // i = current day index
    // holding = 0 means we don't have stock, 1 means we have stock
    function solve(i, holding) {

        // BASE CASE: If we've gone past the last day, no more profit can be made
        if (i >= n) return 0;

        // CASE 1: We DON'T have a stock (holding = 0)
        if (holding === 0) {
            // Option 1 (BUY): Pay prices[i], move to next day with stock
            let buy = -prices[i] + solve(i + 1, 1);

            // Option 2 (REST): Do nothing, move to next day still without stock
            let rest = solve(i + 1, 0);

            // Return the better option
            return Math.max(buy, rest);
        }

        // CASE 2: We HAVE a stock (holding = 1)
        else {
            // Option 1 (SELL): Get prices[i], but cooldown means next action on day i+2
            let sell = prices[i] + solve(i + 2, 0);

            // Option 2 (REST): Do nothing, move to next day still holding stock
            let rest = solve(i + 1, 1);

            // Return the better option
            return Math.max(sell, rest);
        }
    }

    // Start from day 0 with no stock in hand
    return solve(0, 0);
}