// Sum of Left Leaves - Brute Force (Recursive with isLeft flag)
// https://leetcode.com/problems/sum-of-left-leaves/

var sumOfLeftLeaves = function(root) {
    const helper = (node, isLeft) => {
        if (node === null) return 0;

        if (node.left === null && node.right === null) {
            return isLeft ? node.val : 0;
        }

        let leftSum = helper(node.left, true);
        let rightSum = helper(node.right, false);

        return leftSum + rightSum;
    };

    return helper(root, false);
};
