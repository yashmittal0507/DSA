var buildTree = function(inorder, postorder) {
    const inorderMap = new Map();
    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);
    }
    
    let postIndex = postorder.length - 1;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = postorder[postIndex];
        postIndex--;
        const root = new TreeNode(rootVal);
        
        const rootIndex = inorderMap.get(rootVal);
        
        root.right = build(rootIndex + 1, inEnd);
        root.left = build(inStart, rootIndex - 1);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
