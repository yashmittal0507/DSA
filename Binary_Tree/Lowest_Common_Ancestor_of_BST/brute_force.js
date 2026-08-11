var lowestCommonAncestor = function(root, p, q) {
    const findPath = (root, target) => {
        const path = [];
        let current = root;

        while (current) {
            path.push(current);

            if (target.val < current.val) {
                current = current.left;
            } else if (target.val > current.val) {
                current = current.right;
            } else {
                break;
            }
        }
        return path;
    };

    const pathP = findPath(root, p);
    const pathQ = findPath(root, q);

    let lca = null;
    for (let i = 0; i < Math.min(pathP.length, pathQ.length); i++) {
        if (pathP[i] === pathQ[i]) {
            lca = pathP[i];
        } else {
            break;
        }
    }
    return lca;
};
