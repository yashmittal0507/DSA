class TreeNode:
    def __init__(self,val=0,left=None,right=None):
        self.val=val
        self.left=left
        self.right=right


def inOrderTraversal(root):
    if root is None:
        return []
    stack=[]
    ans=[]
    currNode =root
    while (stack or currNode):
        # first we will traverse the left subtree completely then return back
        while (currNode):
            stack.append(currNode)
            currNode=currNode.left
        # once left traversal is completely done,we will start poppping out the node
        # then push its value in ans and traverse its right
        currNode = stack.pop()
        ans.append(currNode.val)
        currNode=currNode.right

    return ans
if __name__ == "__main__":
    # Build the tree manually
    node4 = TreeNode(4)
    node5 = TreeNode(5)
    node2 = TreeNode(2, node4, node5)
    node3 = TreeNode(3)
    root = TreeNode(1, node2, node3)

    result = inOrderTraversal(root)
   
    print(f"inOrderTraversal Traversal:", result)  # Output: [1, 2, 4, 5, 3]

    # Edge case: empty tree
    print(f"Empty tree:", inOrderTraversal(None))  # Output: []

    # Edge case: single node
    print(f"Single node:",inOrderTraversal(TreeNode(42)))  # Output: [42]