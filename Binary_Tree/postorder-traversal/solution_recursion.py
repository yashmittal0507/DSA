
from typing import List, Optional


class TreeNode:
    def __init__(self,val=0,left=None,right=None):
        self.val = val
        self.left = left
        self.right = right
        

class Solution:
    def postorderTraversal(self,root: Optional[TreeNode]) -> List[int]:
        ans=[]

        def dfs(node):
            if node is None:
                return

            dfs(node.left)
            dfs(node.right)
            ans.append(node.val)

        dfs(root)
        return ans
        


node4 = TreeNode(4)
node5 = TreeNode(5)
node2 = TreeNode(2, node4, node5)
node3 = TreeNode(3)
root = TreeNode(1, node2, node3)

sol = Solution()
result = sol.postorderTraversal(root)
print("Preorder Traversal:", result)  # Output: [1, 2, 4, 5, 3]

# Edge case: empty tree
print("Empty tree:", sol.postorderTraversal(None))  # Output: []

# Edge case: single node
print("Single node:", sol.postorderTraversal(TreeNode(42)))  # Output: [42]

        
        