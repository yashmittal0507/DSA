from typing import List
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        currentMaxProduct= nums[0]
        currentMinProduct = nums[0]
        maxProduct = nums[0]

        for i in range(1,len(nums)):
            temp =currentMaxProduct
            currentMaxProduct = max(nums[i],currentMaxProduct*nums[i],currentMinProduct*nums[i])
            currentMinProduct = min(nums[i],temp*nums[i],currentMinProduct*nums[i])
            maxProduct = max(maxProduct,currentMaxProduct)


        return maxProduct

