
def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1  # There is 1 way to make amount 0: use no coins

    for coin in coins:                      # Pick one coin type at a time
        for i in range(coin, amount + 1):   # For each amount from coin value up to target
            dp[i] += dp[i - coin]           # Add the ways we can make (i - coin) to dp[i]

    return dp[amount]


if __name__ == "__main__":
    # Example 1: amount = 5, coins = [1, 2, 5]
    print(change(5, [1, 2, 5]))   # Expected: 4

    # Example 2: amount = 3, coins = [2]
    print(change(3, [2]))         # Expected: 0

    # Example 3: amount = 10, coins = [10]
    print(change(10, [10]))       # Expected: 1

    # Example 4: amount = 3, coins = [1, 2]
    print(change(3, [1, 2]))      # Expected: 2
