// Path Sum III - Brute Force Approach
// For each node, count all downward paths starting from it that sum to targetSum
// Time: O(n^2) worst case | Space: O(h) where h = height of tree

var pathSum = function(root, targetSum) {
    if (root === null) return 0;

    return countPaths(root, targetSum) + pathSum(root.left, targetSum) + pathSum(root.right, targetSum);
};

// Count paths starting from 'node' going downward that sum to remainingSum
var countPaths = function(node, remainingSum) {
    if (node === null) return 0;

    let count = 0;
    if (node.val === remainingSum) count = 1;

    count += countPaths(node.left, remainingSum - node.val);
    count += countPaths(node.right, remainingSum - node.val);

    return count;
};
