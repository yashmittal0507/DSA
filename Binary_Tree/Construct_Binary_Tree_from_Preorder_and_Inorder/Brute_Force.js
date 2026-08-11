var buildTree = function(preorder, inorder) {
    let preIndex = 0;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = preorder[preIndex];
        preIndex++;
        const root = new TreeNode(rootVal);
        
        let rootIndex = -1;
        for (let i = inStart; i <= inEnd; i++) {
            if (inorder[i] === rootVal) {
                rootIndex = i;
                break;
            }
        }
        
        root.left = build(inStart, rootIndex - 1);
        root.right = build(rootIndex + 1, inEnd);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
