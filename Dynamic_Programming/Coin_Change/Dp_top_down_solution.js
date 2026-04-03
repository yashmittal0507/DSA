/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
const coinChange = (coins, amount) => {
    let dp = {}; // ✅ OUTSIDE solve — shared across ALL recursive calls!

    function solve(remaining) {
        if (remaining === 0) return 0;
        if (remaining < 0) return Infinity;
        let minCoins = Infinity;

        if (dp[remaining] !== undefined) { // ✅ use !== undefined, not just if(dp[remaining])
            return dp[remaining]
        }


        for (let coin of coins) {
            let result = solve(remaining - coin);
            minCoins = Math.min(minCoins, result + 1);
        }
        dp[remaining] = minCoins;

        return minCoins;
    }

    let answer = solve(amount);
    return answer === Infinity ? -1 : answer;
}