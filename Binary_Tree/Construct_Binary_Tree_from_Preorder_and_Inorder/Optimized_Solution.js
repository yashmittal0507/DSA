var buildTree = function(preorder, inorder) {
    const inorderMap = new Map();
    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);
    }
    
    let preIndex = 0;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = preorder[preIndex];
        preIndex++;
        const root = new TreeNode(rootVal);
        
        const rootIndex = inorderMap.get(rootVal);
        
        root.left = build(inStart, rootIndex - 1);
        root.right = build(rootIndex + 1, inEnd);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
