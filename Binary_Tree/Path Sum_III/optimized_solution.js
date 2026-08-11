// Path Sum III - Optimized Approach (Prefix Sum + DFS)
// Use a hashmap to track prefix sums and find valid subpaths in O(n)
// Time: O(n) | Space: O(n)

var pathSum = function(root, targetSum) {
    let prefixMap = { 0: 1 };

    const dfs = (node, currentSum) => {
        if (node === null) return 0;

        currentSum += node.val;
        let count = prefixMap[currentSum - targetSum] || 0;

        if (!prefixMap[currentSum]) prefixMap[currentSum] = 0;
        prefixMap[currentSum]++;

        count += dfs(node.left, currentSum);
        count += dfs(node.right, currentSum);

        prefixMap[currentSum]--;

        return count;
    };

    return dfs(root, 0);
};
