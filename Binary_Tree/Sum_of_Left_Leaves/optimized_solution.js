// Sum of Left Leaves - Optimized (Parent-Level Check)
// https://leetcode.com/problems/sum-of-left-leaves/

var sumOfLeftLeaves = function(root) {
    if (root === null) return 0;

    let sum = 0;

    if (root.left !== null) {
        if (root.left.left === null && root.left.right === null) {
            sum += root.left.val;
        } else {
            sum += sumOfLeftLeaves(root.left);
        }
    }

    sum += sumOfLeftLeaves(root.right);

    return sum;
};
