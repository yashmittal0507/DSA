# ============================================================
# LeetCode 144 - Binary Tree Preorder Traversal (Recursive)
# ============================================================
# Preorder = Root → Left → Right
# We visit the current node FIRST, then recurse left, then right.
# ============================================================

from typing import List, Optional


# -----------------------------------------------------------
# Step 1: Define the TreeNode class
# -----------------------------------------------------------
# Each node in a binary tree holds:
#   - val   : the value stored in this node
#   - left  : reference to the left child (None if no child)
#   - right : reference to the right child (None if no child)
# -----------------------------------------------------------
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val      # store the node's value
        self.left = left    # pointer to left child
        self.right = right  # pointer to right child


# -----------------------------------------------------------
# Step 2: The Solution class with the recursive approach
# -----------------------------------------------------------
class Solution:
    def preorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        """
        Returns a list of node values in preorder (Root → Left → Right).

        How it works:
        - We maintain a result list `ans`.
        - We define a helper function `dfs(node)` that:
            1. Checks if `node` is None → if yes, just return (base case).
            2. Appends `node.val` to `ans`       → VISIT the root
            3. Calls `dfs(node.left)`             → go LEFT
            4. Calls `dfs(node.right)`            → go RIGHT
        - Finally we call `dfs(root)` and return `ans`.
        """

        ans = []  # this list will collect all node values in preorder

        # -------------------------------------------------------
        # Step 3: Define the recursive helper (DFS)
        # -------------------------------------------------------
        def dfs(node):
            # BASE CASE: if the node is None, there's nothing to
            # process, so we simply return and stop this branch
            # of recursion.
            if node is None:
                return

            # STEP A — Visit the ROOT node first (this is what
            # makes it "pre"-order — we process the node BEFORE
            # going to its children).
            ans.append(node.val)

            # STEP B — Recurse into the LEFT subtree.
            # This will visit all nodes in the left subtree
            # in preorder before we touch the right subtree.
            dfs(node.left)

            # STEP C — Recurse into the RIGHT subtree.
            # Only after the entire left subtree is done,
            # we move to the right subtree.
            dfs(node.right)

        # -------------------------------------------------------
        # Step 4: Kick off the recursion from the root
        # -------------------------------------------------------
        dfs(root)

        return ans


# ============================================================
# Step 5: Test it locally
# ============================================================
# Build this tree:
#        1
#       / \
#      2   3
#     / \
#    4   5
#
# Expected preorder: [1, 2, 4, 5, 3]
#   - Visit 1 (root)
#   - Go left → Visit 2
#   - Go left → Visit 4
#   - 4 has no children → backtrack
#   - Go right → Visit 5
#   - 5 has no children → backtrack
#   - Back to 1, go right → Visit 3
# ============================================================
if __name__ == "__main__":
    # Build the tree manually
    node4 = TreeNode(4)
    node5 = TreeNode(5)
    node2 = TreeNode(2, node4, node5)
    node3 = TreeNode(3)
    root = TreeNode(1, node2, node3)

    sol = Solution()
    result = sol.preorderTraversal(root)
    print("Preorder Traversal:", result)  # Output: [1, 2, 4, 5, 3]

    # Edge case: empty tree
    print("Empty tree:", sol.preorderTraversal(None))  # Output: []

    # Edge case: single node
    print("Single node:", sol.preorderTraversal(TreeNode(42)))  # Output: [42]
