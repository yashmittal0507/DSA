## Topological Sorting

- Topological sorting is a linear ordering of nodes of a DAG such that for every directed edge from node u to node v, u comes before v in the ordering.

- Example

![Topological sort representation](./topological_sorted_directed_acyclic_graph.png)

output in this case can be `[7,6,5,4,3,2,1,0]` or `[7,5,6,4,2,3,1,0]` or `[7,5,6,4,3,2,1,0]` etc.   

### What are the advantage of topological sorting?

- suppose we want to install some packages in some linear order, but there are some dependencies between the packages. for example, package A depends on package B, which means package B must be installed before package A. in this case, we can use topological sorting to find a linear ordering of packages such that all dependencies are satisfied.

---

## 🔍 How to Recognize a Topological Sort Problem

Before jumping into the problem list, it's crucial to build an **instinct** for when topological sort is the right tool. Here are the patterns to look for:

### Pattern 1 — Dependency / Prerequisite Ordering
> **Keywords:** "must be done before", "prerequisite", "depends on", "required before", "comes before"

The problem gives you a set of items and pairwise constraints like _"A must come before B"_. You need to find a **valid linear ordering** that respects all constraints.

**Examples:**
- _"There are `n` courses. Some courses have prerequisites. Return a valid order to take all courses."_ → **Course Schedule II (LC 210)**
- _"Task B can only start after Task A finishes."_ → Model as edges and topological sort.

---

### Pattern 2 — Cycle Detection in a Directed Graph
> **Keywords:** "is it possible to finish all", "can all tasks be completed", "detect deadlock"

The problem asks whether a valid ordering **exists at all**. If there's a cycle in the dependency graph, no valid ordering exists → return `false` or `[]`.

**Examples:**
- _"Can you finish all `n` courses given the prerequisites?"_ → **Course Schedule (LC 207)**
- _"Is there a deadlock in these resource dependencies?"_

---

### Pattern 3 — Deriving Order from Comparisons
> **Keywords:** "determine the order", "infer the ranking", "given sorted sequences, find the underlying rule"

You're given **sorted data** and need to **reverse‑engineer the ordering rules**, then apply topological sort to get the full order.

**Examples:**
- _"Given a list of words sorted in alien dictionary order, derive the order of characters."_ → **Alien Dictionary (LC 269)**

---

### Pattern 4 — Layer-by-Layer / Level-Based Processing
> **Keywords:** "minimum semesters", "minimum time", "parallel execution", "longest chain"

The problem asks for the **minimum number of rounds/stages** to complete all tasks, where independent tasks can run in parallel. This maps to finding the **longest path in the DAG** (i.e., number of BFS levels in Kahn's algorithm).

**Examples:**
- _"What's the minimum number of semesters to finish all courses?"_ → **Parallel Courses (LC 1136)**
- _"What's the minimum time to complete all tasks if tasks can run in parallel?"_ → **Parallel Courses III (LC 2050)**

---

### Pattern 5 — Build / Compile Order
> **Keywords:** "build order", "compile order", "execution order", "recipe dependencies"

Given a list of items with dependencies (like libraries, modules, recipes with ingredients), find a valid build/execution order.

**Examples:**
- _"Given recipes and their required ingredients (some of which are recipes themselves), find which recipes can be made."_ → **Find All Possible Recipes (LC 2115)**

---

### 🧠 Quick Checklist — Is this a Topological Sort Problem?

Ask yourself these questions:

| # | Question | If YES → |
|---|----------|----------|
| 1 | Are there **directed dependencies** between items? | Likely topological sort |
| 2 | Do I need a **valid ordering** that respects all dependencies? | Topological sort |
| 3 | Do I need to check if a **valid ordering is even possible** (cycle detection)? | Topological sort |
| 4 | Is it about **minimum rounds/stages** for parallel tasks? | Topological sort (BFS levels) |
| 5 | Do I need to **derive ordering rules** from given sorted data? | Build graph → Topological sort |
| 6 | Is the graph **directed and acyclic** (or needs to be checked for cycles)? | Topological sort territory |

> **Rule of thumb:** If you see **"A before B" constraints** and need to find an **order or check feasibility**, think topological sort first.

---

## 📋 Most Frequently Asked Topological Sort Problems on LeetCode

### Tier 1 — Must-Do (Very High Frequency)

These are the most commonly asked topological sort problems across FAANG/MAANG companies. **Master these first.**

| # | Problem | Difficulty | Core Concept | Top Companies | Frequency |
|---|---------|------------|-------------|---------------|-----------|
| **207** | [Course Schedule](https://leetcode.com/problems/course-schedule/) | 🟡 Medium | Cycle detection in DAG | Amazon, Google, Meta, Microsoft, Bloomberg, TikTok | 🔥🔥🔥🔥🔥 |
| **210** | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | 🟡 Medium | Find valid topological order | Amazon, Google, Meta, Microsoft, Apple, Bloomberg | 🔥🔥🔥🔥🔥 |
| **269** | [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) | 🔴 Hard | Derive character order from sorted words | Google, Meta, Amazon, Apple, Airbnb, Bloomberg | 🔥🔥🔥🔥🔥 |

---

### Tier 2 — Frequently Asked (High Frequency)

These appear regularly and test deeper understanding of topological sort patterns.

| # | Problem | Difficulty | Core Concept | Top Companies | Frequency |
|---|---------|------------|-------------|---------------|-----------|
| **310** | [Minimum Height Trees](https://leetcode.com/problems/minimum-height-trees/) | 🟡 Medium | Leaf-peeling (modified topo sort on undirected tree) | Google, Meta, Amazon | 🔥🔥🔥🔥 |
| **329** | [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | 🔴 Hard | DFS + Memoization / Topological sort on matrix | Google, Meta, Amazon, Microsoft | 🔥🔥🔥🔥 |
| **802** | [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) | 🟡 Medium | Reverse graph + Kahn's algorithm | Google, Amazon | 🔥🔥🔥 |
| **1136** | [Parallel Courses](https://leetcode.com/problems/parallel-courses/) | 🟡 Medium | Longest path in DAG (BFS levels) | Google, Meta | 🔥🔥🔥 |
| **2115** | [Find All Possible Recipes from Given Supplies](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/) | 🟡 Medium | Dependency resolution with external supplies | Amazon, Google | 🔥🔥🔥 |

---

### Tier 3 — Good to Know (Medium Frequency)

These are less common but can appear in harder rounds or specific companies.

| # | Problem | Difficulty | Core Concept | Top Companies | Frequency |
|---|---------|------------|-------------|---------------|-----------|
| **444** | [Sequence Reconstruction](https://leetcode.com/problems/sequence-reconstruction/) | 🟡 Medium | Check if topological sort is unique | Google, Amazon | 🔥🔥 |
| **1462** | [Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) | 🟡 Medium | Reachability / transitive closure in DAG | Google, Amazon | 🔥🔥 |
| **1857** | [Largest Color Value in a Directed Graph](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/) | 🔴 Hard | DP on topological sort | Google | 🔥🔥 |
| **2050** | [Parallel Courses III](https://leetcode.com/problems/parallel-courses-iii/) | 🔴 Hard | Max time with parallel + dependent tasks | Google, Amazon | 🔥🔥 |
| **2392** | [Build a Matrix With Conditions](https://leetcode.com/problems/build-a-matrix-with-conditions/) | 🔴 Hard | Two separate topological sorts for row/col | Google | 🔥🔥 |

---

### Company-Wise Breakdown

| Company | Most Asked Problems | Notes |
|---------|--------------------|-------|
| **Amazon** | 207, 210, 269, 2115 | Course Schedule is a staple in OA rounds |
| **Google** | 207, 210, 269, 310, 329, 1857, 2392 | Widest variety; may ask harder variations |
| **Meta** | 207, 210, 269, 329, 1136 | Draws from top-frequency list consistently |
| **Microsoft** | 207, 210, 329 | Focuses on core graph problems |
| **Apple** | 210, 269 | Less frequent but still appears |
| **Bloomberg** | 207, 210, 269 | Standard dependency questions |
| **TikTok** | 207, 210 | Growing presence in coding rounds |

---

### 💡 Key Preparation Tips

1. **Master Course Schedule (207) and Course Schedule II (210) first** — they cover the two fundamental use cases (cycle detection + ordering).
2. **Alien Dictionary (269) is the hardest "standard" problem** — practice graph construction from string comparisons.
3. **Know both approaches:**
   - **Kahn's Algorithm (BFS):** Easier cycle detection (`ans.length < noOfNodes` = cycle exists).
   - **DFS-based:** More natural for problems needing post-order traversal.
4. **Focus on patterns, not memorization** — once you recognize the dependency pattern, the algorithm is always the same.
