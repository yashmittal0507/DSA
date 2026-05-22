from typing import List

class Solution:
    def minimumEffortPath(self, heights: List[List[int]]) -> int:
        rows = len(heights)
        columns = len(heights[0])
        answer = float("inf")
        traversingDirections = [(-1,0),(1,0),(0,-1),(0,1)]
        visited = [[False]*columns for _ in range(rows)]

        def dfs(row, col, currentMaxStepDifference):
            nonlocal answer

            # Reached destination — record this path's max as a candidate answer
            if row == rows - 1 and col == columns - 1:
                answer = min(answer, currentMaxStepDifference)
                return

            # Pruning: any path through here is already worse than our best
            if currentMaxStepDifference >= answer:
                return

            for dr, dc in traversingDirections:
                nr = row + dr
                nc = col + dc

                # Bounds check
                if nr < 0 or nc < 0 or nr >= rows or nc >= columns:
                    continue

                # Skip already visited cells (cycle prevention)
                if visited[nr][nc]:
                    continue

                diff = abs(heights[nr][nc] - heights[row][col])
                newMax = max(currentMaxStepDifference, diff)

                visited[nr][nc] = True
                dfs(nr, nc, newMax)
                visited[nr][nc] = False  # backtrack

        # Mark the starting cell as visited and kick off DFS
        visited[0][0] = True
        dfs(0, 0, 0)
        return answer


# ─── Tests ───────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    sol = Solution()

    # Test 1: LeetCode Example 1
    heights1 = [[1,2,2],[3,8,2],[5,3,5]]
    result1 = sol.minimumEffortPath(heights1)
    assert result1 == 2, f"Test 1 failed: expected 2, got {result1}"
    print(f"Test 1 passed: {result1}")

    # Test 2: LeetCode Example 2
    heights2 = [[1,2,3],[3,8,4],[5,3,5]]
    result2 = sol.minimumEffortPath(heights2)
    assert result2 == 1, f"Test 2 failed: expected 1, got {result2}"
    print(f"Test 2 passed: {result2}")

    # Test 3: LeetCode Example 3 — all 1s snake path (answer = 0)
    heights3 = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]
    result3 = sol.minimumEffortPath(heights3)
    assert result3 == 0, f"Test 3 failed: expected 0, got {result3}"
    print(f"Test 3 passed: {result3}")

    # Test 4: Single cell grid — no steps needed
    heights4 = [[5]]
    result4 = sol.minimumEffortPath(heights4)
    assert result4 == 0, f"Test 4 failed: expected 0, got {result4}"
    print(f"Test 4 passed: {result4}")

    # Test 5: Single row — only one path
    heights5 = [[1, 10, 6, 7, 9, 10, 4, 9]]
    result5 = sol.minimumEffortPath(heights5)
    assert result5 == 9, f"Test 5 failed: expected 9, got {result5}"
    print(f"Test 5 passed: {result5}")

    # Test 6: Single column — only one path
    heights6 = [[1],[3],[5],[2]]
    result6 = sol.minimumEffortPath(heights6)
    assert result6 == 3, f"Test 6 failed: expected 3, got {result6}"
    print(f"Test 6 passed: {result6}")

    # Test 7: Flat grid — all same heights (answer = 0)
    heights7 = [[3,3,3],[3,3,3],[3,3,3]]
    result7 = sol.minimumEffortPath(heights7)
    assert result7 == 0, f"Test 7 failed: expected 0, got {result7}"
    print(f"Test 7 passed: {result7}")

    # Test 8: 2x2 grid
    heights8 = [[1,10],[10,1]]
    result8 = sol.minimumEffortPath(heights8)
    assert result8 == 9, f"Test 8 failed: expected 9, got {result8}"
    print(f"Test 8 passed: {result8}")

    print("\n✅ All tests passed!")
