/**
 * Binary Tree Right Side View — Optimized (DFS, Right-First)
 * LeetCode 199: https://leetcode.com/problems/binary-tree-right-side-view/
 *
 * Approach: DFS always visiting the right child before the left child.
 * The first time we reach any depth, it must be via the rightmost node at
 * that depth. We detect "first visit to a depth" using: depth === result.length.
 *
 * Time:  O(n) — every node is visited exactly once
 * Space: O(h) — call stack depth equals the height of the tree
 *               O(log n) for balanced tree, O(n) for skewed tree
 */

// ─── Recursive DFS (Right-First) ────────────────────────────────────────────

var rightSideView = function(root) {
    let result = [];

    function dfs(node, depth) {
        if (node === null) return;

        if (depth === result.length) {
            result.push(node.val);
        }

        dfs(node.right, depth + 1);
        dfs(node.left,  depth + 1);
    }

    dfs(root, 0);
    return result;
};

// ─── Iterative DFS with Stack (Right-First) ──────────────────────────────────

var rightSideViewIterative = function(root) {
    if (root === null) return [];

    let result = [];
    let stack = [[root, 0]];

    while (stack.length > 0) {
        let [node, depth] = stack.pop();

        if (depth === result.length) {
            result.push(node.val);
        }

        if (node.left)  stack.push([node.left,  depth + 1]);
        if (node.right) stack.push([node.right, depth + 1]);
    }

    return result;
};
