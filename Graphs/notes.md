# Graph Interview Questions — Complete Roadmap

Solve these questions **in order** (phase by phase). Each phase builds on the previous one. By the end, you will have covered every major graph pattern asked in interviews.

---

## Phase 1: Graph Representation & Basic Traversal (BFS / DFS)

> **What you learn:** How to represent a graph, traverse it using BFS and DFS, and apply traversal on 2D grids.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 1 | Number of Islands | [200](https://leetcode.com/problems/number-of-islands/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Microsoft, Meta, Apple, Bloomberg | DFS/BFS on grid | ✅ |
| 2 | Flood Fill | [733](https://leetcode.com/problems/flood-fill/) | Easy | 🔥🔥🔥🔥 | Amazon, Google, Microsoft | DFS/BFS on grid | ✅ |
| 3 | Max Area of Island | [695](https://leetcode.com/problems/max-area-of-island/) | Medium | 🔥🔥🔥🔥 | Amazon, Google, Meta, DoorDash | DFS/BFS + counting | ✅ |
| 4 | Clone Graph | [133](https://leetcode.com/problems/clone-graph/) | Medium | 🔥🔥🔥🔥 | Meta, Google, Amazon, Microsoft | DFS/BFS + HashMap | ✅ |
| 5 | Number of Enclaves | [1020](https://leetcode.com/problems/number-of-enclaves/) | Medium | 🔥🔥🔥 | Amazon, Google | Boundary DFS/BFS | ✅ |
| 6 | Surrounded Regions | [130](https://leetcode.com/problems/surrounded-regions/) | Medium | 🔥🔥🔥🔥 | Google, Amazon, Microsoft | Boundary DFS/BFS | ✅ |
| 7 | Rotting Oranges | [994](https://leetcode.com/problems/rotting-oranges/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Microsoft, Meta | Multi-source BFS | ✅ |
| 8 | 01 Matrix | [542](https://leetcode.com/problems/01-matrix/) | Medium | 🔥🔥🔥 | Amazon, Google, Microsoft | Multi-source BFS | ✅ |
| 9 | Pacific Atlantic Water Flow | [417](https://leetcode.com/problems/pacific-atlantic-water-flow/) | Medium | 🔥🔥🔥🔥 | Google, Amazon, Meta | Reverse DFS from boundaries | ✅ |
| 10 | Word Search | [79](https://leetcode.com/problems/word-search/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Microsoft, Meta, Apple | DFS + Backtracking on grid | ✅ |

### After Phase 1 you should be comfortable with:
- [x] Building adjacency list from edge list
- [x] BFS using a queue
- [x] DFS using recursion or stack
- [x] Traversing 2D grids as graphs (4-directional movement)
- [x] Using a `visited` set/array to avoid revisiting nodes
- [x] Multi-source BFS (starting from multiple nodes at once)

---

## Phase 2: Connected Components & Cycle Detection

> **What you learn:** How to count separate groups in a graph, and how to detect cycles in both undirected and directed graphs.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 11 | Number of Provinces | [547](https://leetcode.com/problems/number-of-provinces/) | Medium | 🔥🔥🔥🔥 | Amazon, Google, Microsoft, Meta | Connected components (DFS/BFS) | ✅ |
| 12 | Number of Connected Components in Undirected Graph | [323](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon | Connected components | ✅ |
| 13 | Keys and Rooms | [841](https://leetcode.com/problems/keys-and-rooms/) | Medium | 🔥🔥🔥 | Google, Amazon | DFS / Reachability | ❌  |
| 14 | Course Schedule (Cycle Detection) | [207](https://leetcode.com/problems/course-schedule/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Meta, Microsoft, Apple | Cycle detection in directed graph | ❌ done in phase 4 |
| 15 | Redundant Connection | [684](https://leetcode.com/problems/redundant-connection/) | Medium | 🔥🔥🔥 | Google, Amazon, Microsoft | Cycle detection in undirected graph | ✅ |
| 16 | Graph Valid Tree | [261](https://leetcode.com/problems/graph-valid-tree/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon | No cycle + connected = tree | ✅ |
| 17 | Is Graph Bipartite? | [785](https://leetcode.com/problems/is-graph-bipartite/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon | 2-coloring / BFS | ✅ |
| 18 | Possible Bipartition | [886](https://leetcode.com/problems/possible-bipartition/) | Medium | 🔥🔥🔥 | Google, Amazon | 2-coloring / BFS | ❌ |

### After Phase 2 you should be comfortable with:
- [x] Counting connected components
- [x] Detecting cycles in undirected graphs (DFS parent tracking)
- [x] Detecting cycles in directed graphs (DFS with 3-color states: unvisited, in-progress, done)
- [x] Bipartite graph checking (2-colorability)

---

## Phase 3: Union-Find (Disjoint Set Union)

> **What you learn:** A data structure for efficiently grouping nodes and checking if two nodes belong to the same group. Very powerful for connectivity problems.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 19 | Number of Provinces (redo with Union-Find) | [547](https://leetcode.com/problems/number-of-provinces/) | Medium | 🔥🔥🔥🔥 | Amazon, Google, Microsoft | Union-Find basics | ✅ |
| 20 | Redundant Connection (redo with Union-Find) | [684](https://leetcode.com/problems/redundant-connection/) | Medium | 🔥🔥🔥 | Google, Amazon | Union-Find cycle detection | ✅ |
| 21 | Accounts Merge | [721](https://leetcode.com/problems/accounts-merge/) | Medium | 🔥🔥🔥🔥🔥 | Meta, Google, Amazon, Microsoft | Union-Find + HashMap | ✅ |
| 22 | Longest Consecutive Sequence | [128](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium | 🔥🔥🔥🔥 | Google, Amazon, Meta | Union-Find / HashSet | ✅ |
| 23 | Number of Operations to Make Network Connected | [1319](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) | Medium | 🔥🔥🔥 | Google, Microsoft | Union-Find + edge counting | |
| 24 | Most Stones Removed with Same Row or Column | [947](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) | Medium | 🔥🔥🔥 | Google, Amazon | Union-Find | |
| 25 | Smallest String With Swaps | [1202](https://leetcode.com/problems/smallest-string-with-swaps/) | Medium | 🔥🔥🔥 | Amazon, Google | Union-Find + sorting within components | |
| 26 | Number of Islands II | [305](https://leetcode.com/problems/number-of-islands-ii/) | Hard | 🔥🔥🔥🔥 | Google, Amazon, Meta | Union-Find + dynamic connectivity | ✅ |

### After Phase 3 you should be comfortable with:
- [x] Implementing Union-Find with path compression and union by rank
- [x] Knowing when to use Union-Find vs DFS/BFS
- [x] Using Union-Find for dynamic connectivity

---

## Phase 4: Topological Sort

> **What you learn:** How to find an ordering of nodes in a directed graph where every edge goes from an earlier node to a later node. Used in dependency resolution problems.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 26 | Course Schedule | [207](https://leetcode.com/problems/course-schedule/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Meta, Microsoft | Topological Sort (Kahn's BFS) | |
| 27 | Course Schedule II | [210](https://leetcode.com/problems/course-schedule-ii/) | Medium | 🔥🔥🔥🔥🔥 | Amazon, Google, Meta, Microsoft | Topological Sort (return ordering) | |
| 28 | Find All Possible Recipes from Given Supplies | [2115](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) | Medium | 🔥🔥🔥 | Google, Amazon | Topological Sort | |
| 29 | Alien Dictionary | [269](https://leetcode.com/problems/alien-dictionary/) | Hard | 🔥🔥🔥🔥🔥 | Google, Meta, Amazon, Apple, Airbnb | Topological Sort from comparisons | |
| 30 | Longest Increasing Path in a Matrix | [329](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | Hard | 🔥🔥🔥🔥 | Google, Meta, Amazon | DFS + Memoization / Topological Sort | |
| 31 | Parallel Courses | [1136](https://leetcode.com/problems/parallel-courses/) | Medium | 🔥🔥🔥 | Google, Amazon | Topological Sort + level counting | |
| 32 | Sort Items by Groups Respecting Dependencies | [1203](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/) | Hard | 🔥🔥 | Google | Double Topological Sort | |

### After Phase 4 you should be comfortable with:
- [x] Kahn's algorithm (BFS-based topological sort using in-degree)
- [x] DFS-based topological sort (post-order + reverse)
- [x] Detecting if topological sort is possible (no cycle in DAG)
- [x] Building a graph from implicit relationships (like Alien Dictionary)

---

## Phase 5: Shortest Path Algorithms

> **What you learn:** BFS for unweighted graphs, Dijkstra for non-negative weighted graphs, Bellman-Ford for graphs with negative weights, Floyd-Warshall for all-pairs shortest path.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 33 | Shortest Path in Binary Matrix | [1091](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | Medium | 🔥🔥🔥🔥 | Meta, Google, Amazon | BFS shortest path (unweighted) | |
| 34 | Word Ladder | [127](https://leetcode.com/problems/word-ladder/) | Hard | 🔥🔥🔥🔥🔥 | Amazon, Google, Meta, Microsoft, Apple | BFS shortest path | |
| 35 | Network Delay Time | [743](https://leetcode.com/problems/network-delay-time/) | Medium | 🔥🔥🔥🔥 | Google, Amazon, Microsoft | Dijkstra's algorithm | |
| 36 | Path with Minimum Effort | [1631](https://leetcode.com/problems/path-with-minimum-effort/) | Medium | 🔥🔥🔥 | Google, Amazon | Dijkstra on grid | |
| 37 | Swim in Rising Water | [778](https://leetcode.com/problems/swim-in-rising-water/) | Hard | 🔥🔥🔥 | Google, Amazon | Dijkstra / Binary Search + BFS | |
| 38 | Cheapest Flights Within K Stops | [787](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | Medium | 🔥🔥🔥🔥🔥 | Google, Amazon, Meta, Microsoft | Bellman-Ford / Modified Dijkstra | |
| 39 | Path with Maximum Probability | [1514](https://leetcode.com/problems/path-with-maximum-probability/) | Medium | 🔥🔥🔥 | Google, Amazon | Modified Dijkstra (max instead of min) | |
| 40 | Find the City With the Smallest Number of Neighbors at a Threshold Distance | [1334](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | Medium | 🔥🔥🔥 | Google, Amazon | Floyd-Warshall / Dijkstra | |
| 41 | Shortest Path to Get All Keys | [864](https://leetcode.com/problems/shortest-path-to-get-all-keys/) | Hard | 🔥🔥🔥 | Google, Amazon | BFS + Bitmask state | |

### After Phase 5 you should be comfortable with:
- [x] BFS for shortest path in unweighted graphs
- [x] Dijkstra's algorithm using a min-heap
- [x] Bellman-Ford for negative weights
- [x] Floyd-Warshall for all-pairs shortest path
- [x] Choosing the right algorithm based on the problem constraints

---

## Phase 6: Minimum Spanning Tree (MST)

> **What you learn:** How to connect all vertices in a weighted graph with the minimum total edge cost.

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 42 | Min Cost to Connect All Points | [1584](https://leetcode.com/problems/min-cost-to-connect-all-points/) | Medium | 🔥🔥🔥🔥 | Amazon, Google, Microsoft | Prim's / Kruskal's | |
| 43 | Connecting Cities With Minimum Cost | [1135](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) | Medium | 🔥🔥🔥 | Amazon, Google | Kruskal's + Union-Find | |
| 44 | Optimize Water Distribution in a Village | [1168](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) | Hard | 🔥🔥🔥 | Google, Meta | MST with virtual node | |

### After Phase 6 you should be comfortable with:
- [x] Prim's algorithm (grow MST from a node using min-heap)
- [x] Kruskal's algorithm (sort edges + Union-Find)
- [x] Knowing when to apply MST

---

## Phase 7: Advanced Graph Problems

> **What you learn:** Patterns that combine multiple techniques — backtracking, state-based BFS, multi-source problems, and special graph structures.

### 7a. Backtracking on Graphs

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 45 | Word Search II | [212](https://leetcode.com/problems/word-search-ii/) | Hard | 🔥🔥🔥🔥 | Amazon, Google, Meta, Microsoft | DFS + Trie on grid | |
| 46 | Reconstruct Itinerary | [332](https://leetcode.com/problems/reconstruct-itinerary/) | Hard | 🔥🔥🔥🔥 | Google, Amazon, Meta | Euler path (Hierholzer's) | |
| 47 | All Paths From Source to Target | [797](https://leetcode.com/problems/all-paths-from-source-to-target/) | Medium | 🔥🔥🔥 | Google, Amazon | DFS + Backtracking | |

### 7b. State-based BFS (BFS with extra dimensions)

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 48 | Shortest Path to Get All Keys | [864](https://leetcode.com/problems/shortest-path-to-get-all-keys/) | Hard | 🔥🔥🔥 | Google, Amazon | BFS + Bitmask | |
| 49 | Open the Lock | [752](https://leetcode.com/problems/open-the-lock/) | Medium | 🔥🔥🔥🔥 | Google, Amazon, Meta | BFS on state graph | |
| 50 | Minimum Moves to Move a Box to Their Target Location | [1263](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/) | Hard | 🔥🔥 | Google | BFS with complex state | |
| 51 | Sliding Puzzle | [773](https://leetcode.com/problems/sliding-puzzle/) | Hard | 🔥🔥🔥 | Google, Amazon | BFS on state | |

### 7c. Graph Coloring & Bipartite

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 52 | Is Graph Bipartite? | [785](https://leetcode.com/problems/is-graph-bipartite/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon | 2-coloring BFS/DFS | |
| 53 | Flower Planting With No Adjacent | [1042](https://leetcode.com/problems/flower-planting-with-no-adjacent/) | Medium | 🔥🔥 | Google | Graph coloring | |

### 7d. Strongly Connected Components & Critical Connections

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 54 | Critical Connections in a Network | [1192](https://leetcode.com/problems/critical-connections-in-a-network/) | Hard | 🔥🔥🔥🔥 | Amazon, Google | Tarjan's algorithm (bridges) | |
| 55 | Minimum Number of Days to Disconnect Island | [1568](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/) | Hard | 🔥🔥 | Google | Articulation points | |

### 7e. Multi-source & Special Traversal

| # | Problem | LeetCode | Difficulty | Frequency | Companies | Key Concept | Completed Status |
|---|---------|----------|------------|-----------|-----------|-------------|------------------|
| 56 | Walls and Gates | [286](https://leetcode.com/problems/walls-and-gates/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon | Multi-source BFS | |
| 57 | Shortest Bridge | [934](https://leetcode.com/problems/shortest-bridge/) | Medium | 🔥🔥🔥 | Google, Amazon, Microsoft | DFS to find island + BFS to expand | |
| 58 | Making A Large Island | [827](https://leetcode.com/problems/making-a-large-island/) | Hard | 🔥🔥🔥 | Google, Amazon, Meta | DFS + component labeling | |
| 59 | Bus Routes | [815](https://leetcode.com/problems/bus-routes/) | Hard | 🔥🔥🔥 | Google, Amazon | BFS on route-level graph | |
| 60 | Evaluate Division | [399](https://leetcode.com/problems/evaluate-division/) | Medium | 🔥🔥🔥🔥 | Google, Meta, Amazon, Microsoft | Weighted graph DFS/BFS / Union-Find | |

---

## Summary: Which Pattern to Use When

| If the problem asks for... | Use this technique |
|---|---|
| Exploring all cells / finding regions in a grid | DFS / BFS |
| Shortest path (unweighted) | BFS |
| Shortest path (weighted, non-negative) | Dijkstra |
| Shortest path (weighted, negative edges) | Bellman-Ford |
| Shortest path (all pairs) | Floyd-Warshall |
| Number of connected groups | DFS / BFS / Union-Find |
| Ordering with dependencies | Topological Sort |
| Cycle detection (directed graph) | DFS (3-color) / Topological Sort |
| Cycle detection (undirected graph) | DFS (parent tracking) / Union-Find |
| Can we split into 2 groups? | Bipartite check (2-coloring) |
| Connect everything with minimum cost | MST (Prim / Kruskal) |
| Dynamic "are these connected?" queries | Union-Find |
| Finding bridges / articulation points | Tarjan's algorithm |
| Visiting all edges exactly once | Euler path (Hierholzer's) |

---

## Frequency Legend

| Symbol | Meaning |
|---|---|
| 🔥🔥🔥🔥🔥 | Very Frequently asked — expect this in interviews |
| 🔥🔥🔥🔥 | Frequently asked — high chance of appearing |
| 🔥🔥🔥 | Moderately asked — good to know |
| 🔥🔥 | Occasionally asked — shows up at specific companies |

---

## Recommended Solving Order

1. **Phase 1 → Phase 2 → Phase 3** (Build strong DFS/BFS/Union-Find foundation)
2. **Phase 4** (Topological Sort — relies on DFS knowledge from Phase 1-2)
3. **Phase 5** (Shortest Path — relies on BFS from Phase 1)
4. **Phase 6** (MST — relies on Union-Find from Phase 3)
5. **Phase 7** (Advanced — combines everything)

> **Total: 60 problems.** If you solve all 60, you will have seen every major graph pattern that appears in coding interviews.

---

## 📅 10-Week Study Plan (6 problems/week)

> **Pace:** ~1 problem/day with 1 rest day per week for revision.
> **Daily routine:** Read the problem → try for 25 min → if stuck, study the pattern → code → dry-run → re-solve next day from scratch.

---

### Week 1 — Grid DFS/BFS Fundamentals (Phase 1)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 1 | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | Medium | Core DFS/BFS on grid — the foundation |
| Tue | 2 | [Flood Fill](https://leetcode.com/problems/flood-fill/) | Easy | Same traversal, easier variant — build confidence |
| Wed | 3 | [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | Medium | DFS/BFS + counting — track sizes |
| Thu | 4 | [Clone Graph](https://leetcode.com/problems/clone-graph/) | Medium | DFS/BFS + HashMap — adjacency list graph |
| Fri | 5 | [Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/) | Medium | Boundary DFS — eliminate border-touching land |
| Sat | 6 | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | Medium | Same boundary DFS pattern, different twist |
| Sun | — | **Revision Day** | — | Re-solve #1, #3 from scratch without looking |

> 🎯 **Week 1 goal:** Be able to write grid DFS/BFS from scratch in under 10 min.

---

### Week 2 — Multi-source BFS & Grid Mastery (Phase 1 contd.)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 7 | [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | Medium | Multi-source BFS — simultaneous spread |
| Tue | 8 | [01 Matrix](https://leetcode.com/problems/01-matrix/) | Medium | Multi-source BFS — nearest distance |
| Wed | 9 | [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | Medium | Reverse BFS from boundaries — intersection |
| Thu | 10 | [Word Search](https://leetcode.com/problems/word-search/) | Medium | DFS + Backtracking on grid |
| Fri | 11 | [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) | Medium | Adjacency matrix → connected components |
| Sat | 12 | [Number of Connected Components](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Medium | Edge list → adjacency list → components |
| Sun | — | **Revision Day** | — | Re-solve #7, #10 from scratch |

> 🎯 **Week 2 goal:** Master multi-source BFS and be comfortable with grid ↔ adjacency list conversions.

---

### Week 3 — Cycle Detection & Bipartite (Phase 2)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 13 | [Keys and Rooms](https://leetcode.com/problems/keys-and-rooms/) | Medium | DFS reachability — warm up |
| Tue | 14 | [Course Schedule](https://leetcode.com/problems/course-schedule/) | Medium | Cycle detection in directed graph (3-color DFS) |
| Wed | 15 | [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | Medium | Cycle detection in undirected graph |
| Thu | 16 | [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) | Medium | No cycle + fully connected = tree |
| Fri | 17 | [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) | Medium | 2-coloring with BFS/DFS |
| Sat | 18 | [Possible Bipartition](https://leetcode.com/problems/possible-bipartition/) | Medium | Same bipartite pattern, real-world modeling |
| Sun | — | **Revision Day** | — | Re-solve #14, #17 from scratch |

> 🎯 **Week 3 goal:** Instantly recognize cycle detection and bipartite checking patterns.

---

### Week 4 — Union-Find (Phase 3)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 19 | [Number of Provinces (Union-Find)](https://leetcode.com/problems/number-of-provinces/) | Medium | Implement Union-Find from scratch |
| Tue | 20 | [Redundant Connection (Union-Find)](https://leetcode.com/problems/redundant-connection/) | Medium | Union-Find for cycle detection |
| Wed | 21 | [Accounts Merge](https://leetcode.com/problems/accounts-merge/) | Medium | Union-Find + HashMap — string-based grouping |
| Thu | 22 | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium | Union-Find / HashSet approach |
| Fri | 23 | [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) | Medium | Union-Find + edge counting |
| Sat | 24 | [Most Stones Removed](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) | Medium | Union-Find with coordinate trick |
| Sun | — | **Revision Day** | — | Write Union-Find template from memory |

> 🎯 **Week 4 goal:** Write path-compressed, rank-based Union-Find from scratch in under 5 min.

---

### Week 5 — Union-Find Finish + Topological Sort Start (Phase 3–4)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 25 | [Smallest String With Swaps](https://leetcode.com/problems/smallest-string-with-swaps/) | Medium | Union-Find + sorting within components |
| Tue | 26 | [Course Schedule (Kahn's BFS)](https://leetcode.com/problems/course-schedule/) | Medium | Topological Sort — Kahn's algorithm |
| Wed | 27 | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | Medium | Topological Sort — return the ordering |
| Thu | 28 | [Find All Possible Recipes](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) | Medium | Topological Sort with supplies |
| Fri | 29 | [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) | Hard | Build graph from comparisons + Topo Sort |
| Sat | 30 | [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | Hard | DFS + Memo / Topological Sort on grid |
| Sun | — | **Revision Day** | — | Re-solve #29 (tricky edge cases) |

> 🎯 **Week 5 goal:** Be able to write Kahn's algorithm from scratch and derive graph relationships from implicit constraints.

---

### Week 6 — Topological Sort Finish + Shortest Path Start (Phase 4–5)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 31 | [Parallel Courses](https://leetcode.com/problems/parallel-courses/) | Medium | Topo Sort + level counting (BFS layers) |
| Tue | 32 | [Sort Items by Groups](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/) | Hard | Double Topological Sort — hardest topo problem |
| Wed | 33 | [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | Medium | BFS shortest path — 8-directional grid |
| Thu | 34 | [Word Ladder](https://leetcode.com/problems/word-ladder/) | Hard | BFS on implicit graph (word transformation) |
| Fri | 35 | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | Medium | Dijkstra's algorithm — classic |
| Sat | 36 | [Path with Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | Medium | Dijkstra on grid (max instead of sum) |
| Sun | — | **Revision Day** | — | Re-solve #34, #35 from scratch |

> 🎯 **Week 6 goal:** Transition confidently from unweighted BFS to weighted Dijkstra.

---

### Week 7 — Shortest Path Mastery (Phase 5 contd.)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 37 | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | Hard | Dijkstra / Binary Search + BFS on grid |
| Tue | 38 | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | Medium | Bellman-Ford / Modified Dijkstra with K limit |
| Wed | 39 | [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | Medium | Dijkstra variant (max-heap, multiply) |
| Thu | 40 | [Find the City](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | Medium | Floyd-Warshall — all-pairs shortest path |
| Fri | 41 | [Shortest Path to Get All Keys](https://leetcode.com/problems/shortest-path-to-get-all-keys/) | Hard | BFS + Bitmask state |
| Sat | 42 | [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | Medium | Prim's / Kruskal's — MST intro |
| Sun | — | **Revision Day** | — | Compare Dijkstra vs Bellman-Ford vs Floyd-Warshall |

> 🎯 **Week 7 goal:** Know exactly when to use Dijkstra / Bellman-Ford / Floyd-Warshall and implement each from scratch.

---

### Week 8 — MST + Backtracking on Graphs (Phase 6–7a)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 43 | [Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) | Medium | Kruskal's + Union-Find |
| Tue | 44 | [Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) | Hard | MST with virtual node trick |
| Wed | 45 | [Word Search II](https://leetcode.com/problems/word-search-ii/) | Hard | DFS + Trie on grid — combine patterns |
| Thu | 46 | [Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | Hard | Euler path — Hierholzer's algorithm |
| Fri | 47 | [All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/) | Medium | DFS + Backtracking on DAG |
| Sat | — | **Catch-up / Revision** | — | Re-solve any unsolved/shaky problems from weeks 6-8 |
| Sun | — | **Revision Day** | — | Write Prim's and Kruskal's from memory |

> 🎯 **Week 8 goal:** Complete MST and graph backtracking. Be able to explain Hierholzer's algorithm clearly.

---

### Week 9 — State-based BFS + Graph Coloring (Phase 7b–7c)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 48 | [Shortest Path to Get All Keys](https://leetcode.com/problems/shortest-path-to-get-all-keys/) | Hard | BFS + Bitmask — re-visit with fresh eyes |
| Tue | 49 | [Open the Lock](https://leetcode.com/problems/open-the-lock/) | Medium | BFS on abstract state graph |
| Wed | 50 | [Minimum Moves to Move a Box](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/) | Hard | BFS with complex (box, player) state |
| Thu | 51 | [Sliding Puzzle](https://leetcode.com/problems/sliding-puzzle/) | Hard | BFS on board state (string encoding) |
| Fri | 52 | [Is Graph Bipartite? (revisit)](https://leetcode.com/problems/is-graph-bipartite/) | Medium | Quick re-solve — should be fast now |
| Sat | 53 | [Flower Planting With No Adjacent](https://leetcode.com/problems/flower-planting-with-no-adjacent/) | Medium | Greedy graph coloring |
| Sun | — | **Revision Day** | — | Practice encoding complex states for BFS |

> 🎯 **Week 9 goal:** Master the "BFS on state space" meta-pattern — the hardest BFS variant.

---

### Week 10 — Tarjan's + Multi-source Advanced + Final Review (Phase 7d–7e)

| Day | # | Problem | Difficulty | Key Focus |
|-----|---|---------|------------|-----------|
| Mon | 54 | [Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) | Hard | Tarjan's algorithm — finding bridges |
| Tue | 55 | [Minimum Days to Disconnect Island](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/) | Hard | Articulation points |
| Wed | 56 | [Walls and Gates](https://leetcode.com/problems/walls-and-gates/) | Medium | Multi-source BFS (revisit with mastery) |
| Thu | 57 | [Shortest Bridge](https://leetcode.com/problems/shortest-bridge/) | Medium | DFS + BFS combo |
| Fri | 58 | [Making A Large Island](https://leetcode.com/problems/making-a-large-island/) | Hard | DFS + component labeling |
| Sat | 59 | [Bus Routes](https://leetcode.com/problems/bus-routes/) | Hard | BFS on route-level graph |
| Sun | 60 | [Evaluate Division](https://leetcode.com/problems/evaluate-division/) | Medium | Weighted graph DFS / Union-Find |

> 🎯 **Week 10 goal:** Finish all 60 problems. You now know every major graph pattern for interviews. 🎉

---

### 📊 Weekly Breakdown Summary

| Week | Phase(s) | Theme | Problems | Difficulty Mix |
|------|----------|-------|----------|----------------|
| 1 | Phase 1 | Grid DFS/BFS fundamentals | #1 – #6 | 1 Easy, 5 Medium |
| 2 | Phase 1–2 | Multi-source BFS, connected components | #7 – #12 | 6 Medium |
| 3 | Phase 2 | Cycle detection, bipartite | #13 – #18 | 6 Medium |
| 4 | Phase 3 | Union-Find | #19 – #24 | 6 Medium |
| 5 | Phase 3–4 | Union-Find finish, Topological Sort | #25 – #30 | 4 Medium, 2 Hard |
| 6 | Phase 4–5 | Topo Sort finish, shortest path intro | #31 – #36 | 4 Medium, 2 Hard |
| 7 | Phase 5–6 | Shortest path mastery, MST intro | #37 – #42 | 4 Medium, 2 Hard |
| 8 | Phase 6–7a | MST finish, graph backtracking | #43 – #47 | 2 Medium, 3 Hard |
| 9 | Phase 7b–7c | State-based BFS, graph coloring | #48 – #53 | 2 Medium, 4 Hard |
| 10 | Phase 7d–7e | Tarjan's, multi-source advanced, finale | #54 – #60 | 3 Medium, 4 Hard |

> 💡 **Notice the difficulty curve:** Weeks 1–4 are all Easy/Medium to build a solid foundation. Hard problems gradually ramp up from Week 5 onward, peaking in Weeks 9–10 when you have all the prerequisite patterns mastered.

---

### 🔑 Tips for Sticking to the Plan

1. **Never skip the revision day.** Re-solving problems from memory is where real learning happens.
2. **If you can't solve a problem in 30 min**, study the solution, understand it deeply, and re-solve it the next day without looking.
3. **Track your solves.** Mark each problem with ✅ (solved independently), 🔄 (needed hints), or 📖 (studied solution) to know what to revisit.
4. **Don't rush.** Understanding one problem deeply is worth more than skimming five.
5. **After Week 10**, go back and re-solve all 📖 and 🔄 problems. That's your real mastery pass.

