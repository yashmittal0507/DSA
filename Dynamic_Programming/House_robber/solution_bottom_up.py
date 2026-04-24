"""
[Leetcode 198. House Robber]
(https://leetcode.com/problems/house-robber/description/)


Example 1:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.

Example 2:

Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).
Total amount you can rob = 2 + 9 + 1 = 12.
"""


# TC: O(n), SC: O(n)
# Solution 1 - using bottom up approach with an extra maxRobbery array
def rob_solution1(houses):
    n = len(houses)
    if n == 1:
        return houses[0]

    max_robbery = [houses[0], max(houses[0], houses[1])]  # base cases

    for i in range(2, n):
        max_robbery.append(max(max_robbery[i - 2] + houses[i], max_robbery[i - 1]))

    return max_robbery[n - 1]


# TC: O(n), SC: O(1) - optimized extra space by removing extra array
# Solution 2
def rob_solution2(houses):
    n = len(houses)
    if n == 1:
        return houses[0]

    # Base case
    p2 = houses[0]
    p1 = max(houses[0], houses[1])

    for i in range(2, n):
        curr = max(houses[i] + p2, p1)
        p2 = p1
        p1 = curr

    return p1


# TC: O(n), SC: O(1) - bottom up approach without any base case
# Solution 3
def rob_solution3(houses):
    n = len(houses)
    previous_n_1_house_robbery = 0  # maximum robbery done upto i-1
    previous_n_2_robbery = 0  # maximum robbery done upto i-2
    curr = 0

    for i in range(0, n):
        curr = max(previous_n_2_robbery + houses[i], previous_n_1_house_robbery)
        previous_n_2_robbery = previous_n_1_house_robbery
        previous_n_1_house_robbery = curr

    return curr
