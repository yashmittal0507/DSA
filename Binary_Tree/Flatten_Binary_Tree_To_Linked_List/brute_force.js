var flatten = function(root) {
    if (!root) return;
    
    const nodes = [];
    
    const preorder = (node) => {
        if (!node) return;
        nodes.push(node);
        preorder(node.left);
        preorder(node.right);
    };
    
    preorder(root);
    
    for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].left = null;
        nodes[i].right = nodes[i + 1];
    }
    
    nodes[nodes.length - 1].left = null;
    nodes[nodes.length - 1].right = null;
};
