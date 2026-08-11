class Solution:
    def minDepth(self, root):
        if root is None:                          # edge case: empty tree → depth 0
            return 0

        queue = [(root, 1)]                       # seed queue with (node, depth_at_node)

        while queue:
            node, depth = queue.pop(0)            # pop from FRONT (index 0) — FIFO order

            if node.left is None and node.right is None:  # first leaf found = minimum depth
                return depth

            if node.left:                         # add left child with incremented depth
                queue.append((node.left,  depth + 1))
            if node.right:                        # add right child with incremented depth
                queue.append((node.right, depth + 1))
