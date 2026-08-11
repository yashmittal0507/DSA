// LeetCode 1448: Count Good Nodes in Binary Tree
// Brute Force: Carrying entire path array, scanning for max at each node
// Time: O(n × h) | Space: O(h)

var goodNodes = function(root) {
    const count = [0];

    const dfs = (node, path) => {
        if (node === null) return;

        path.push(node.val);

        const maxInPath = Math.max(...path);

        if (node.val >= maxInPath) {
            count[0]++;
        }

        dfs(node.left, path);
        dfs(node.right, path);

        path.pop();
    };

    dfs(root, []);
    return count[0];
};
