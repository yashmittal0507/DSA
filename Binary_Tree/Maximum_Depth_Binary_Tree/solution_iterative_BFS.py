
# Iterative approach using BFS
# we are using level order traversal
from collections import deque
from typing import Optional
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0
        queue = deque([root])
        depth=0

        while queue:
            depth+=1
            levelSize = len(queue)

            for _ in range (levelSize):
                node = queue.popleft()
                if node.left:  queue.append(node.left)
                if node.right: queue.append(node.right)
        
        return depth

if __name__ == "__main__":
    sol = Solution()

    # Helper: build tree from level-order list (None = no node)
    def build_tree(values):
        if not values or values[0] is None:
            return None
        root = TreeNode(values[0])
        queue = [root]
        i = 1
        while queue and i < len(values):
            node = queue.pop(0)
            if i < len(values) and values[i] is not None:
                node.left = TreeNode(values[i])
                queue.append(node.left)
            i += 1
            if i < len(values) and values[i] is not None:
                node.right = TreeNode(values[i])
                queue.append(node.right)
            i += 1
        return root

    test_cases = [
        ([3, 9, 20, None, None, 15, 7], 3),      # LeetCode example 1
        ([1, None, 2], 2),                         # LeetCode example 2
        ([], 0),                                   # empty tree
        ([1], 1),                                  # single node
        ([1, 2, 3, 4, 5], 3),                      # balanced-ish tree
        ([1, None, 2, None, 3, None, 4], 4),       # right-skewed (linked list)
        ([1, 2, None, 3, None, 4, None], 4),       # left-skewed (linked list)
    ]

    passed = 0
    for i, (values, expected) in enumerate(test_cases, 1):
        try:
            root = build_tree(values)
            result = sol.maxDepth(root)
            ok = result == expected
            status = "PASS" if ok else "FAIL"
            if ok:
                passed += 1
            print(f"Test {i}: {status} | tree={values} | expected={expected} | got={result}")
        except Exception as e:
            print(f"Test {i}: ERROR | tree={values} | expected={expected} | exception={type(e).__name__}: {e}")

    print(f"\n{passed}/{len(test_cases)} tests passed")