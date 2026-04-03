### Commutable Island

Here we need to find the minimum cost to connect all the islands such that all the islands are connected with each other.

We can use Kruskal's algorithm to solve this problem.

### Kruskal's Algorithm

Kruskal's algorithm is a greedy algorithm that finds the minimum spanning tree of a connected, undirected graph with weighted edges.

**Algorithm:**
1. Sort all the edges in such a way that the edges connected with the minimum weight is at the beginning.
2. Initialize an empty MST.
3. Iterate through the sorted edges and add an edge to the MST if it does not form a cycle.
4. Repeat until the MST has V-1 edges, where V is the number of vertices.

**Time Complexity:** O(E log E) or O(E log V), where E is the number of edges and V is the number of vertices.
**Space Complexity:** O(V + E)