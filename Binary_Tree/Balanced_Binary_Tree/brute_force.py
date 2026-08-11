# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        if root is None:
            return True
        
        def calculateHeight(root):
            if root is None:
                return -1
            leftSubtreeHeight = calculateHeight(root.left)
            rightSubtreeHeight = calculateHeight(root.right)
            return 1+ max(leftSubtreeHeight,rightSubtreeHeight)
        leftTreeHeight = calculateHeight(root.left)
        rightTreeHeight = calculateHeight(root.right)
        if abs(leftTreeHeight-rightTreeHeight)>1:
            return False
        return self.isBalanced(root.left) and self.isBalanced(root.right)