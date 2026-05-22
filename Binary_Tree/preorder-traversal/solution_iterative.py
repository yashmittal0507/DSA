class TreeNode:
    def __init__(self,val=0,left=None,right=None):
        self.val=val
        self.left=left
        self.right=right


def preOrderTraversal(root):
    if root is None:
        return None
    stack=[root]
    ans=[]
    while(stack):
        curr=stack.pop()
       
        ans.append(curr.val)
        if curr.right:
            stack.append(curr.right)
        if curr.left:
            stack.append(curr.left)

    return ans
if __name__ == "__main__":
    # Build the tree manually
    node4 = TreeNode(4)
    node5 = TreeNode(5)
    node2 = TreeNode(2, node4, node5)
    node3 = TreeNode(3)
    root = TreeNode(1, node2, node3)

    result = preOrderTraversal(root)
   
    print(f"Preorder Traversal:", result)  # Output: [1, 2, 4, 5, 3]

    # Edge case: empty tree
    print(f"Empty tree:", preOrderTraversal(None))  # Output: []

    # Edge case: single node
    print(f"Single node:",preOrderTraversal(TreeNode(42)))  # Output: [42]