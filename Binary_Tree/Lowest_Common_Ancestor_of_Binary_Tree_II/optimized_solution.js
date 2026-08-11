var lowestCommonAncestor = function(root, p, q) {
   let count = 0;
    const DFS =(node,p,q)=>{
        if(!node) return null;

        let left = DFS(node.left,p,q);
        let right = DFS(node.right,p,q);

        if(node === p || node === q) {
           count++;
            return node;
        }

        if(left && right) return node;
       
        return left || right;
    }
  
   let result = DFS(root, p, q);
   return count === 2 ? result : null;
};
