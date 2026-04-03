/**
 * @param {string[][]} tickets
 * @return {string[]}
 */
var findItinerary = function (tickets) {
    // we will first create a adjacency list;
    let adjacencyList = {};
    for (let [from, to] of tickets) {
        if (!adjacencyList[from]) {
            adjacencyList[from] = []
        }
        adjacencyList[from].push(to);
    }
    //console.log({adjacencyList});
    /* since we have to return the itineary with lowest lexical order so we will keep the values sorted
    in the adjacency list */
    for (let nodes in adjacencyList) {
        adjacencyList[nodes].sort();
    }
    console.log({ adjacencyList });
    let outputPath = [];
    const dfs = (currentNode) => {
        const destinations = adjacencyList[currentNode] || [];
        console.log(destinations);
        while (destinations.length) {
            const neighbour = adjacencyList[currentNode]?.shift();
            dfs(neighbour);
        }
        // This is to handle corner case mentioned in readme section 2
        outputPath.push(currentNode);
    }
    dfs("JFK");
    return outputPath.reverse();

};

const input = [['JFK', 'A'], ['JFK', 'B'], ['B', 'JFK']];

console.log(findItinerary(input));

