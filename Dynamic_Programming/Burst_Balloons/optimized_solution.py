from typing import List

class Solution:
    def maxCoins(self, nums: List[int]) -> int:
        paddedNums =[1]+nums+[1]
        n = len(paddedNums)
        dp = {}  # key: (left, right) tuple, value: max coins for that range
        
        def solve(left,right):
            if right-left<=1:
                return 0
            # (left,right) is a tuple e.g. (0,5) — used as a dictionary key
            # Check if we already computed the answer for this range
            if (left,right) in dp:
                return dp[(left,right)]
            maxCoinsSum=0
            for last in range(left+1,right):
                coins = paddedNums[left]*paddedNums[last]*paddedNums[right]+solve(left,last)+solve(last,right)
                maxCoinsSum = max(maxCoinsSum,coins)
            # Cache the result so we don't recompute it
            dp[(left,right)] = maxCoinsSum
            return maxCoinsSum

        
        return solve(0,n-1)


s = Solution()

# Example 1: nums = [3, 1, 5, 8] → Expected: 167
assert s.maxCoins([3, 1, 5, 8]) == 167, f"Expected 167, got {s.maxCoins([3, 1, 5, 8])}"

# Example 2: nums = [1, 5] → Expected: 10
assert s.maxCoins([1, 5]) == 10, f"Expected 10, got {s.maxCoins([1, 5])}"

print("All test cases passed ✅")
