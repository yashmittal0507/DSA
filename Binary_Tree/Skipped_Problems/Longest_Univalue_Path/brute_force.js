var longestUnivaluePath = function(root) {
    let maxLen = 0;                                              // global max path length

    const arrowLength = (node) => {                              // compute longest univalue arrow from node downward
        if (node === null) return 0;                             // base case: null has 0 length

        let leftArrow = 0;                                      // extension going left
        let rightArrow = 0;                                     // extension going right

        if (node.left !== null && node.left.val === node.val) { // left child matches?
            leftArrow = 1 + arrowLength(node.left);             // extend: 1 edge + recurse deeper
        }
        if (node.right !== null && node.right.val === node.val) { // right child matches?
            rightArrow = 1 + arrowLength(node.right);           // extend: 1 edge + recurse deeper
        }

        return Math.max(leftArrow, rightArrow);                 // return the longer direction
    };

    const traverse = (node) => {                                 // visit EVERY node in tree
        if (node === null) return;                               // base case

        let leftArrow = 0;                                      // univalue extension going left from this node
        let rightArrow = 0;                                     // univalue extension going right from this node

        if (node.left !== null && node.left.val === node.val) { // left child matches?
            leftArrow = 1 + arrowLength(node.left);             // compute arrow by SEPARATE DFS (redundant!)
        }
        if (node.right !== null && node.right.val === node.val) { // right child matches?
            rightArrow = 1 + arrowLength(node.right);           // compute arrow by SEPARATE DFS (redundant!)
        }

        maxLen = Math.max(maxLen, leftArrow + rightArrow);       // update global max

        traverse(node.left);                                     // move to left child
        traverse(node.right);                                    // move to right child
    };

    traverse(root);                                              // start traversal
    return maxLen;                                               // return answer
};
