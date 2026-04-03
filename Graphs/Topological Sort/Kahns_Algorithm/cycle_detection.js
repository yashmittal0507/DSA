function isCycleInGraphUsingKahn(graph, noOfNodes) {

    // create the indegree array;
    let indegree = new Array(noOfNodes).fill(0);
    let ans = [];

    for (let i = 0; i < noOfNodes; i++) {
        for (let node of graph[i]) {
            indegree[node]++;
        }
    }

    // console.log({ indegree });
    // Push indegree = 0 elements in queue
    let queue = [];
    for (let i = 0; i < indegree.length; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }
    // console.log({ queue });
    /* Traverse over the queue and after extracting one element from the
    queue we will add it to the ans array and explore all its neighbours.
    while exploring neighbours we will decrease the indegree of each neighbour by 1.
    if the indegree of any neighbour becomes 0 then we will add it to the queue
    */

    while (queue.length) {
        let currNode = queue.shift();
        ans.push(currNode);

        for (let neighbour of graph[currNode]) {
            indegree[neighbour]--;
            if (indegree[neighbour] === 0) {
                queue.push(neighbour);
            }
        }
    }
    // THis code detects if a cycle exists in a directed graph
    if (ans.length !== noOfNodes) {
        console.log({ ans });
        console.log("Graph has a cycle,and topological sort is not possible");
        return []
    }
    return ans;


};

//Example 1: This graph has a cycle

const adjacencyList = [
    [], // 0 There are no directed edged from node 0
    [], // 1 There are no directed edges from node 1
    [3], // 2--> 3 There are directed edge from 2 to 3
    [1, 5], // 3 -> 1 and 3-->5 There is a directed edge from node 3 to node 1 and node 3 to node 5
    [0, 1], // 4 -> 1 There is a directed edge from node 4 to node 1
    [0, 2] // 5 -> 0, 5 -> 2 There is a directed edge from node 5 to node 0 and node 5 to node 2
];

console.log(isCycleInGraphUsingKahn(adjacencyList, 6));
