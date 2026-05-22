class TreeNode:
    def __init__(self,val=0,left=None,right=None):
        self.val=val
        self.left=left
        self.right=right

# Implementing post order traversal using 2 stacks 
def postOrderIterativeTraversal(root):
    stack1=[root]
    stack2=[]

    while(stack1):
        currNode = stack1.pop()
        if currNode is None:
            continue
        stack2.append(currNode.val)
        stack1.append(currNode.left)
        stack1.append(currNode.right)
    stack2.reverse()
    return stack2


# Implementation 2: Implementing post order traversal using a single stack
# Here we will first go all the way left, then peek at the stack top
# to check if the right subtree exists and hasn't been visited yet.
# We track the lastVisitedNode to avoid re-processing the right child.
def postOrderIterativeTraversalUsingSingleStack(root):
    currNode = root
    stack = []
    lastVisitedNode = None
    ans = []

    while stack or currNode:
        # Go all the way to the leftmost node
        while currNode:
            stack.append(currNode)
            currNode = currNode.left

        # Peek at the top of the stack (don't pop yet)
        peekNode = stack[-1]

        # If right child exists and we haven't already visited it
        if peekNode.right and peekNode.right is not lastVisitedNode:
            currNode = peekNode.right
        else:
            # Both children are done — process this node
            ans.append(peekNode.val)
            lastVisitedNode = stack.pop()

    return ans


if __name__ == "__main__":
    # Build the tree manually
    node4 = TreeNode(4)
    node5 = TreeNode(5)
    node2 = TreeNode(2, node4, node5)
    node3 = TreeNode(3)
    root = TreeNode(1, node2, node3)

    # Test 2-stack implementation
    print("--- 2-Stack Implementation ---")
    print("postOrderIterativeTraversal Traversal:", postOrderIterativeTraversal(root))  # Output: [4, 5, 2, 3, 1]
    print("Empty tree:", postOrderIterativeTraversal(None))  # Output: []
    print("Single node:", postOrderIterativeTraversal(TreeNode(42)))  # Output: [42]

    print()

    # Test single-stack implementation
    print("--- Single-Stack Implementation ---")
    # Rebuild tree (previous call mutated nothing, but let's be explicit)
    node4 = TreeNode(4)
    node5 = TreeNode(5)
    node2 = TreeNode(2, node4, node5)
    node3 = TreeNode(3)
    root = TreeNode(1, node2, node3)

    print("postOrderIterativeTraversalUsingSingleStack Traversal:", postOrderIterativeTraversalUsingSingleStack(root))  # Output: [4, 5, 2, 3, 1]
    print("Empty tree:", postOrderIterativeTraversalUsingSingleStack(None))  # Output: []
    print("Single node:", postOrderIterativeTraversalUsingSingleStack(TreeNode(42)))  # Output: [42]