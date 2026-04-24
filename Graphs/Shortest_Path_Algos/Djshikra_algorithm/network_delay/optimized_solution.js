
/*
Leetcode:743 Network Delay Time
You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node, vi is the target node, and wi is the time it takes for a signal to travel from source to target.

We will send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal. If it is impossible for all the n nodes to receive the signal, return -1.


Example 1:

Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
Output: 2


Example 2:

Input: times = [[1,2,1]], n = 2, k = 1
Output: 1

Example 3:

Input: times = [[1,2,1]], n = 2, k = 2
Output: -1

*/
import MinHeap from '../optimized_solution_using_priority_queue';

/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function (times, n, k) {

    let graph = Array.from({ length: n + 1 }, () => []) // it will represent the graph in the form such that every element contains
    // the list of edges starting from that node along with weight.

    for (let time of times) {
        let [source, target, weight] = time;
        graph[source].push([target, weight]);

    }
    // since nodes are 1 indexed so we will need n+1 nodes
    const distances = new Array(n + 1).fill(Infinity);
    distances[k] = 0;

    let pq = new MinHeap();
    pq.push([0, k]);

    while (!pq.isEmpty) {

        const [distance, node] = pq.pop();

        if (distance > distances[node]) { // stale node check
            continue;
        }

        for (const [neigbour, weight] of graph[node]) {
            if (distances[node] + weight < distances[neigbour]) {
                distances[neigbour] = distances[node] + weight;
                pq.push([distances[neigbour], neigbour])
            }
        }
    }
    const minimumTime = Math.max(...distances.slice(1));
    return minimumTime === Infinity?-1:minimumTime




};
[[2, 1, 1], [2, 3, 1], [3, 4, 1]]
// adjacencyMap =