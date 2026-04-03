// LeetCode:133 [Clone Graph] (https://leetcode.com/problems/clone-graph/description/)


/* Example 1:


Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
Output: [[2,4],[1,3],[2,4],[1,3]]
Explanation: There are 4 nodes in the graph.
1st node (val = 1)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
2nd node (val = 2)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).
3rd node (val = 3)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
4th node (val = 4)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).


Example 2:


Input: adjList = [[]]
Output: [[]]
Explanation: Note that the input contains one empty list. The graph consists of only one node with val = 1 and it does not have any neighbors.

Example 3:

Input: adjList = []
Output: []
Explanation: This an empty graph, it does not have any nodes.

*/

/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */

// same problem with DFS solution using stack instead of queue
var cloneGraph = function (root) {
    if (!root) return null;
    let stack = [root];
    let visited = new Map(); // The reason we took it Map is we want to return a copy of the actual graph so, we can store each node of the orginal graph as the key and store the cloned node as the value.
    const clonedGraphRoot = new Node(root.val);
    visited.set(root, clonedGraphRoot);
    while (stack.length) {
        let currentNode = stack.pop()
        for (adjNodes of currentNode.neighbors) {
            if (!visited.has(adjNodes)) {
                stack.push(adjNodes);
                visited.set(adjNodes, new Node(adjNodes.val));
            }
            let cloneCurr = visited.get(currentNode);
            cloneCurr.neighbors.push(visited.get(adjNodes));

        }
    }
    return clonedGraphRoot
};