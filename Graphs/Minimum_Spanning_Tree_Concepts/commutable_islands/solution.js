/* Asked in Amazon
Problem Description

There are A islands and there are M bridges connecting them. Each bridge has some cost attached to it.

We need to find bridges with minimal cost such that all islands are connected.

It is guaranteed that input data will contain at least one possible scenario in which all islands are connected with each other.



Problem Constraints

1 <= A, M <= 6*104

1 <= B[i][0], B[i][1] <= A

1 <= B[i][2] <= 103



Input Format

The first argument contains an integer, A, representing the number of islands.

The second argument contains an 2-d integer matrix, B, of size M x 3 where Island B[i][0] and B[i][1] are connected using a bridge of cost B[i][2].



Output Format

Return an integer representing the minimal cost required.


Example Input

Input 1:

 A = 4
 B = [  [1, 2, 1]
        [2, 3, 4]
        [1, 4, 3]
        [4, 3, 2]
        [1, 3, 10]  ]
Input 2:

 A = 4
 B = [  [1, 2, 1]
        [2, 3, 2]
        [3, 4, 4]
        [1, 4, 3]   ]


Example Output

Output 1:

 6
Output 2:

 6


Example Explanation

Explanation 1:

 We can choose bridges (1, 2, 1), (1, 4, 3) and (4, 3, 2), where the total cost incurred will be (1 + 3 + 2) = 6.
Explanation 2:

 We can choose bridges (1, 2, 1), (2, 3, 2) and (1, 4, 3), where the total cost incurred will be (1 + 2 + 3) = 6.


*/

//PART 1 — Union-Find setup (detects loops)
function solve(A, B) {

        // parent[i] = i means island i is its own root (no group yet)
        const parent = [];
        for (let i = 0; i <= A; i++) {
                parent[i] = i;
        }
        // rank helps keep the tree flat — we always attach smaller tree under bigger
        const rank = new Array(A + 1).fill(0);

        // find() → follows parent pointers until it reaches the root
        // "Path compression": on the way back, point everyone directly to root
        // so future lookups are O(1) instead of walking a long chain
        function find(x) {
                if (parent[x] !== x) parent[x] = find(parent[x]); // ← path compression
                return parent[x];
        }

        // union() → merges two groups together
        // Returns false if they were already in the same group (= loop detected!)
        function union(x, y) {
                const rx = find(x), ry = find(y);
                if (rx === ry) return false; // ← same root = already connected = LOOP!

                // Attach smaller tree under the larger one (union by rank)
                if (rank[rx] < rank[ry]) parent[rx] = ry;
                else if (rank[rx] > rank[ry]) parent[ry] = rx;
                else { parent[ry] = rx; rank[rx]++; }
                return true; // ← successfully merged, no loop
        }
        //PART 2 — Sort all edges by cost (cheapest first)
        // B[i] = [island1, island2, cost]
        // We sort so Kruskal always tries the cheapest bridge next
        B.sort((a, b) => a[2] - b[2]);
        //PART 3 — Greedily pick edges (the heart of Kruskal's)
        let totalCost = 0;
        let edgesUsed = 0;

        for (const [u, v, cost] of B) {

                // Try to union the two islands this bridge connects
                if (union(u, v)) {       // ← returns true = no loop → safe to add!
                        totalCost += cost;
                        edgesUsed++;
                }
                // If union() returned false → same group already → skip this bridge

                // Early exit: a spanning tree of A nodes needs exactly A-1 edges
                if (edgesUsed === A - 1) break;
        }

        return totalCost;
}


const A1 = 4;
const B1 = [[1, 2, 1], [2, 3, 4], [1, 4, 3], [4, 3, 2], [1, 3, 10]];
console.log(solve(A1, B1)); // → 6  ✅

const A2 = 4;
const B2 = [[1, 2, 1], [2, 3, 2], [3, 4, 4], [1, 4, 3]];
console.log(solve(A2, B2)); // → 6  ✅  