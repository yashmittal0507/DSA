
from typing import List
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        n = len(prices)
        minBuyPriceAtIndex = []
        minBuyPriceAtIndex.append(prices[0])
        memo = [-1]*n
        for i in range(1,n):
            minBuyPriceAtIndex.append(min(prices[i],minBuyPriceAtIndex[i-1]))
        
        def solve(index):
            if index == n:
                return 0
            if memo[index]!=-1:
                return memo[index]
            
            maxProfitIfSold = prices[index] - minBuyPriceAtIndex[index]
            maxProfitIfSkip = solve(index+1)

            memo[index] = max(maxProfitIfSold,maxProfitIfSkip)
            return memo[index]
            
        return solve(0)


# --------- Test Cases ---------
sol = Solution()

tests = [
    ([7, 1, 5, 3, 6, 4], 5),     # LeetCode Example 1
    ([7, 6, 4, 3, 1], 0),         # LeetCode Example 2
    ([1, 2], 1),                   # Simple profit
    ([2, 1], 0),                   # No profit
    ([1], 0),                      # Single element
    ([3, 3, 3, 3], 0),            # All same prices
    ([1, 2, 3, 4, 5], 4),         # Increasing prices
    ([2, 4, 1, 7], 6),            # Buy at 1, sell at 7
]

for prices, expected in tests:
    result = sol.maxProfit(prices)
    status = '✅ PASS' if result == expected else '❌ FAIL'
    print(f'{str(prices):<35} Expected: {expected}, Got: {result}  {status}')