/**
 * Binary Tree Right Side View — Brute Force (BFS, Level-Order)
 * LeetCode 199: https://leetcode.com/problems/binary-tree-right-side-view/
 *
 * Approach: BFS level by level. At each level, the LAST node is the one
 * visible from the right side. Capture it using levelSize snapshot.
 *
 * Time:  O(n) — every node is enqueued and dequeued exactly once
 * Space: O(n) — queue can hold up to n/2 nodes (widest level of a balanced tree)
 */

var rightSideView = function(root) {
    if (root === null) return [];

    let result = [];
    let queue = [root];

    while (queue.length > 0) {
        let levelSize = queue.length;

        for (let i = 0; i < levelSize; i++) {
            let node = queue.shift();

            if (i === levelSize - 1) {
                result.push(node.val);
            }

            if (node.left)  queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    return result;
};
