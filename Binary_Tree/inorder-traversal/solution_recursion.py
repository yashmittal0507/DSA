
class TreeNode:
    def __init__(self,val=0,left=None,right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def inorderTraversal(self,root: Optional[TreeNode]) -> List[int]:
        ans = []

        def dfs(node):
            if node is None:
                return

            dfs(node.left)
            ans.append(node.val)
            dfs(node.right)

        dfs(root)
        return ans


node4 = TreeNode(4)
node5 = TreeNode(5)
node2 = TreeNode(2, node4, node5)
node3 = TreeNode(3)
root = TreeNode(1, node2, node3)

sol = Solution()
result = sol.inorderTraversal(root)
print("Inorder Traversal:", result)  # Output: [4, 2, 5, 1, 3]

# Edge case: empty tree
print("Empty tree:", sol.inorderTraversal(None))  # Output: []

# Edge case: single node
print("Single node:", sol.inorderTraversal(TreeNode(42)))  # Output: [42]

        