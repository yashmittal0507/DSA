var flatten = function(root) {
    let current = root;
    
    while (current) {
        if (current.left) {
            let rightmost = current.left;
            while (rightmost.right) {
                rightmost = rightmost.right;
            }
            
            rightmost.right = current.right;
            current.right = current.left;
            current.left = null;
        }
        
        current = current.right;
    }
};
