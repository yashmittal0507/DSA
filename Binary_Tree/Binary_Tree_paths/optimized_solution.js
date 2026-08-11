var binaryTreePaths = function(root) {
    const result = [];                          // stores all root-to-leaf path strings

    const dfs = (node, path) => {
        if (node === null) return;              // base case: null node, do nothing

        path.push(node.val);                    // add current node to the path array (O(1) operation)

        if (node.left === null && node.right === null) {
            result.push(path.join("->"));       // leaf: join array into string and save
        } else {
            dfs(node.left, path);               // explore left subtree
            dfs(node.right, path);              // explore right subtree
        }

        path.pop();                             // BACKTRACK: remove current node before returning to parent
    };

    dfs(root, []);                              // start DFS with empty path array
    return result;                              // return all collected paths
};
