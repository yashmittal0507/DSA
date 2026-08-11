var buildTree = function(inorder, postorder) {
    let postIndex = postorder.length - 1;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = postorder[postIndex];
        postIndex--;
        const root = new TreeNode(rootVal);
        
        let rootIndex = -1;
        for (let i = inStart; i <= inEnd; i++) {
            if (inorder[i] === rootVal) {
                rootIndex = i;
                break;
            }
        }
        
        root.right = build(rootIndex + 1, inEnd);
        root.left = build(inStart, rootIndex - 1);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
