var longestUnivaluePath = function(root) {
    let maxLen = 0;                                          // global max — longest univalue path found

    const dfs = (node) => {                                  // post-order DFS returning arrow length
        if (node === null) return 0;                         // base case: null has 0 arrow length

        let leftLen = dfs(node.left);                        // get left child's best downward arrow length
        let rightLen = dfs(node.right);                      // get right child's best downward arrow length

        let leftArrow = 0;                                   // edges extending left from current node
        let rightArrow = 0;                                  // edges extending right from current node

        if (node.left !== null && node.left.val === node.val) {
            leftArrow = leftLen + 1;                         // left child matches — extend its arrow by 1
        }
        if (node.right !== null && node.right.val === node.val) {
            rightArrow = rightLen + 1;                       // right child matches — extend its arrow by 1
        }

        maxLen = Math.max(maxLen, leftArrow + rightArrow);   // update global max (path through this node)

        return Math.max(leftArrow, rightArrow);              // return best single-direction arrow to parent
    };

    dfs(root);                                               // kick off DFS
    return maxLen;                                           // return the longest univalue path
};
