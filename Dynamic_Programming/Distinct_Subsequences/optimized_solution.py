# def numDistinct(s, t):
#     m, n = len(s), len(t)
#     memo = [[-1] * n for _ in range(m)]

#     def solve(i, j):
#         if j < 0:
#             return 1
#         if i < 0:
#             return 0

#         if memo[i][j] != -1:
#             return memo[i][j]

#         if s[i] == t[j]:
#             memo[i][j] = solve(i - 1, j - 1) + solve(i - 1, j)
#         else:
#             memo[i][j] = solve(i - 1, j)

#         return memo[i][j]

#     return solve(m - 1, n - 1)


#please solve on ur own