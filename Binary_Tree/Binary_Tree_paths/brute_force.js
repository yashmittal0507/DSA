var binaryTreePaths = function(root) {
    const result = [];                                      // stores all root-to-leaf path strings

    const dfs = (node, currentPath) => {
        if (node === null) return;                          // base case: null node, do nothing

        // build the path string: if path is empty (root node), just use value
        // otherwise append "->value" to existing path
        currentPath = currentPath === ""
            ? `${node.val}`                                 // root node: start fresh
            : `${currentPath}->${node.val}`;                // non-root: append with arrow

        // if this node is a leaf, save the completed path
        if (node.left === null && node.right === null) {
            result.push(currentPath);                       // path is complete, add to result
            return;                                         // no children to explore
        }

        dfs(node.left, currentPath);                        // explore left subtree with updated path
        dfs(node.right, currentPath);                       // explore right subtree with updated path
    };

    dfs(root, "");                                          // start DFS from root with empty path
    return result;                                          // return all collected paths
};
