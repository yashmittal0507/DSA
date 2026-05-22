from typing import List

class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        current_sum=nums[0]
        max_sum= nums[0]

        for i in range(1,len(nums)):
            current_sum = max(nums[i],nums[i]+current_sum)
            max_sum = max(current_sum,max_sum)
        return max_sum


if __name__ == "__main__":
    sol = Solution()

    test_cases = [
        ([-2, 1, -3, 4, -1, 2, 1, -5, 4], 6),   # classic LeetCode example -> [4,-1,2,1]
        ([1], 1),                                # single element
        ([5, 4, -1, 7, 8], 23),                  # all-positive tail
        ([-1], -1),                              # single negative
        ([-2, -1, -3, -4], -1),                  # all negatives
        ([1, 2, 3, 4, 5], 15),                   # all positives
        ([-2, 1], 1),                            # negative then positive
        ([8, -19, 5, -4, 20], 21),               # subarray spans middle
    ]

    passed = 0
    for i, (nums, expected) in enumerate(test_cases, 1):
        try:
            result = sol.maxSubArray(nums)
            ok = result == expected
            status = "PASS" if ok else "FAIL"
            if ok:
                passed += 1
            print(f"Test {i}: {status} | nums={nums} | expected={expected} | got={result}")
        except Exception as e:
            print(f"Test {i}: ERROR | nums={nums} | expected={expected} | exception={type(e).__name__}: {e}")

    print(f"\n{passed}/{len(test_cases)} tests passed")
