// LeetCode 1448: Count Good Nodes in Binary Tree
// Optimized Approach: Top-Down DFS carrying maxSoFar
// Time: O(n) | Space: O(h)

var goodNodes = function(root) {
    const dfs = (node, maxSoFar) => {
        if (node === null) return 0;

        let count = 0;
        if (node.val >= maxSoFar) {
            count = 1;
        }

        maxSoFar = Math.max(maxSoFar, node.val);

        count += dfs(node.left, maxSoFar);
        count += dfs(node.right, maxSoFar);

        return count;
    };

    return dfs(root, -Infinity);
};
