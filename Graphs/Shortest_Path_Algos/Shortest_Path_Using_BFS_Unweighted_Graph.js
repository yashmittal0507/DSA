
// Given the adjacency list of an unweighted graph, find the shortest path from a given source node to all other nodes.

// This function finds the shortest distance from a given source node to all other nodes in an unweighted graph.
const shortestDistance = (graph, source) => {
    const queue = [source];// initialize queue with the source
    const distance = new Array(graph.length).fill(Infinity);

    distance[source] = 0 // distance of the source node to itself is 0

    while (queue.length) {
        const currentNode = queue.shift();
        // exploring the neighbours of current Node

        for (let neighbour of graph[currentNode]) {
            if (distance[neighbour] === Infinity) {
                distance[neighbour] = distance[currentNode] + 1 // add the distance from current node for every neighbour
                queue.push(neighbour);
            }



        }


    }
    return distance;
}

// below function will calculate the shortestPath and return the path
const shortestPath = (graph, source, target) => {
    const queue = [source];
    const distance = new Array(graph.length).fill(Infinity);
    let path = new Array(graph.length).fill(-1);
    distance[source] = 0;

    while (queue.length) {
        const currentNode = queue.shift();

        for (let neighbour of graph[currentNode]) {
            if (distance[neighbour] === Infinity) {
                distance[neighbour] = distance[currentNode] + 1;
                path[neighbour] = currentNode;
                // ✅ track parent

                console.log("path", path);
                queue.push(neighbour);
            }
        }
    }

    // ✅ Reconstruct path from target back to source
    let result = [];
    let current = target;

    while (current !== -1) {
        result.push(current);
        current = path[current];
    }

    return result.reverse();
}



const graph = [
    [1, 2], // 0
    [3],    // 1
    [4],    // 2
    [5],    // 3
    [3],    // 4
    []      // 5
];

// console.log(shortestDistance(graph, 0));
console.log(shortestPath(graph, 0, 5));

