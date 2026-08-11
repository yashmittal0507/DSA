var connect = function(root) {
    if (!root) return null;
    
    let current = root;
    
    while (current) {
        const dummy = new Node(0);
        let tail = dummy;
        
        let node = current;
        while (node) {
            if (node.left) {
                tail.next = node.left;
                tail = tail.next;
            }
            if (node.right) {
                tail.next = node.right;
                tail = tail.next;
            }
            node = node.next;
        }
        
        current = dummy.next;
    }
    
    return root;
};
