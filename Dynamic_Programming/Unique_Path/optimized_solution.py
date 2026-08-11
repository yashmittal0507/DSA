# Unique Paths - All Approaches in Python

# Approach 1: Brute Force (Recursion)
def uniquePaths_brute(m: int, n: int) -> int:
    def solve(i, j):
        if i == m - 1 and j == n - 1:
            return 1
        if i >= m or j >= n:
            return 0
        return solve(i + 1, j) + solve(i, j + 1)
    return solve(0, 0)

# Approach 2: Top-Down DP (Memoization)
def uniquePaths_memo(m: int, n: int) -> int:
    memo = [[-1] * n for _ in range(m)]
    def solve(i, j):
        if i == m - 1 and j == n - 1:
            return 1
        if i >= m or j >= n:
            return 0
        if memo[i][j] != -1:
            return memo[i][j]
        memo[i][j] = solve(i + 1, j) + solve(i, j + 1)
        return memo[i][j]
    return solve(0, 0)

# Approach 3: Bottom-Up DP (Tabulation)
def uniquePaths_tab(m: int, n: int) -> int:
    dp = [[0] * n for _ in range(m)]
    for j in range(n):
        dp[0][j] = 1
    for i in range(m):
        dp[i][0] = 1
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    return dp[m - 1][n - 1]

# Approach 4: Space Optimized
def uniquePaths_opt(m: int, n: int) -> int:
    prev = [1] * n
    for i in range(1, m):
        for j in range(1, n):
            prev[j] = prev[j] + prev[j - 1]
    return prev[n - 1]

# Test
print("Brute Force:", uniquePaths_brute(3, 7), uniquePaths_brute(3, 2))  # 28, 3
print("Memoization:", uniquePaths_memo(3, 7), uniquePaths_memo(3, 2))    # 28, 3
print("Tabulation: ", uniquePaths_tab(3, 7), uniquePaths_tab(3, 2))      # 28, 3
print("Optimized:  ", uniquePaths_opt(3, 7), uniquePaths_opt(3, 2))      # 28, 3
