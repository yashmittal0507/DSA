# LeetCode 617: Merge Two Binary Trees
# BRUTE FORCE: Recursive — builds a BRAND NEW tree (does not touch the inputs).
#
# Same merging logic as the optimized solution, but every node is freshly
# allocated, so it uses extra O(n) space for the brand-new output tree.

# Definition for a binary tree node (provided by LeetCode):
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right


def mergeTrees(root1, root2):
    # If both nodes are missing, there is nothing to build here -> None.
    if root1 is None and root2 is None:
        return None

    # Grab each node's value, treating a missing node as 0 (so it adds nothing).
    v1 = root1.val if root1 else 0
    v2 = root2.val if root2 else 0

    # Create a BRAND NEW node holding the summed value (this is the extra space).
    merged = TreeNode(v1 + v2)

    # Recursively build the left child from the two left children.
    merged.left = mergeTrees(root1.left if root1 else None,
                             root2.left if root2 else None)

    # Recursively build the right child from the two right children.
    merged.right = mergeTrees(root1.right if root1 else None,
                              root2.right if root2 else None)

    # Return the newly built subtree.
    return merged
