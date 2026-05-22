
from typing import List
class Solution:
    def combinationSum4(self, nums: List[int], target: int) -> int:
        memo = [-1]*target+1
        def solve(remainingAmount):
            noOfWays = 0

            if remainingAmount == 0: return 1
            if remainingAmount < 0: return 0

            if memo[remainingAmount]!=-1:
                return memo[remainingAmount]
            
            for num in nums:
                noOfWays+=solve(remainingAmount-num)
            
            memo[remainingAmount]=noOfWays

            return noOfWays
        return solve(target)

        