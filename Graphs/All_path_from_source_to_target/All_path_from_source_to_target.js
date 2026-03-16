/* Q.1 Leetcode problem 797 All Paths From Source to Target: https://leetcode.com/problems/all-paths-from-source-to-target/description/?envType=problem-list-v2&envId=graph 

This problem looks similar to backtracking.Go to the depth of the node and once we find the final n-1 node, then backtrack from that path.
It will be solved by DFS + Recursion + Backtracking

In the sample input they have already given the adjacency list.

Input: graph = [[1,2],[3],[3],[]] <---  This is the adjacency list
Output: [[0,1,3],[0,2,3]] <--- This is the output
Explanation: There are two paths: 0 -> 1 -> 3 and 0 -> 2 -> 3.

*/
/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function (graph) {
    let start = 0; // As graph nodes are represented as indexes of the graph array.
    let end = graph.length - 1;
    const allPaths = []; // output 2D path array which contains all the paths

    // here we will use DFS with backtracking approach since only uisng DFS gives one path from source to destination.
    // we will use recursive approach for DFS

    const dfs = (currentNode, path) => {

        if (currentNode === end) {
            console.log(path);
            allPaths.push([...path]);
            return;
        }

        for (let neighbour of graph[currentNode]) { // neighbours of each graph node are the graph array elements
            path.push(neighbour);
            dfs(neighbour, path);
            path.pop(neighbour);

        }

    }
    dfs(start, [0])// the starting node will be the initial path array.
    return allPaths;
};

