function topologicalSort(graph, noOfNodes) {

    let ans = [];
    let visited = new Set();

    const dfs = (currentNode) => {
        visited.add(currentNode);

        for (let neighbor of graph[currentNode]) {
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
        }
        ans.push(currentNode); // Here we push the node after visiting all its neighbors ;At this step the ans will be [0,1,3,2,4,5]
    }

    for (let i = 0; i < noOfNodes; i++) { // We are iterating through all the nodes so we can cover disconnected graph as well
        if (!visited.has(i)) {
            dfs(i)
        }
    }
    return ans.reverse();
}

//Example 1:

const adjacencyList = [
    [], // 0 There are no directed edged from node 0
    [], // 1 There are no directed edges from node 1
    [3], // 2 There are no directed edges from node 2
    [1], // 3 -> 1 There is a directed edge from node 3 to node 1
    [0, 1], // 4 -> 1 There is a directed edge from node 4 to node 1
    [0, 2] // 5 -> 0, 5 -> 2 There is a directed edge from node 5 to node 0 and node 5 to node 2
];

console.log(topologicalSort(adjacencyList, 6));

// Example 2 : For disconnected graph

const adjacencyList2 = [
    [], // 0 There are no directed edged from node 0
    [], // 1 There are no directed edges from node 1
    [], // 2 There are no directed edges from node 2
    [1], // 3 -> 1 There is a directed edge from node 3 to node 1
    [1], // 4 -> 1 There is a directed edge from node 4 to node 1
    [0, 2] // 5 -> 0, 5 -> 2 There is a directed edge from node 5 to node 0 and node 5 to node 2
];

console.log(topologicalSort(adjacencyList2, 6));

