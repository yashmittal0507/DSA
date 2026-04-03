# Minimum Spanning Tree (MST)

## What is it?

> **Connect all points using the least total cost, without any loops.**

A **Minimum Spanning Tree** is a subset of edges from a graph that:
1. Connects **every node** (directly or indirectly)
2. Has **no cycles (loops)**
3. Has the **minimum possible total edge weight (cost)**

---

## Simple Analogy

Imagine you're a government engineer laying electric cables to connect **5 villages**. You don't need every possible cable — just *enough* so every village gets electricity, while spending the *minimum* money on cable.

That minimum-cost set of cables = **Minimum Spanning Tree**

---

## Example — 5 Cities with Cable Costs

### Full Graph (all possible connections)

```
     A ——4—— B
     |  \    |
     2   6   5
     |    \  |
     C ——3—— D
      \     /
       7   1
        \ /
         E
```

All edges and their costs:

| Edge | Cost |
|------|------|
| A–B  | 4    |
| A–C  | 2    |
| B–C  | 6    |
| B–D  | 5    |
| C–D  | 3    |
| C–E  | 7    |
| D–E  | 1    |

---

### Minimum Spanning Tree (chosen edges only)

```
     A ——4—— B
     |
     2
     |
     C ——3—— D
              |
              1
              |
              E
```

**Total Cost = 1 + 2 + 3 + 4 = 10** ✅

---

## How to Find the MST — Kruskal's Algorithm

**Step:** Sort all edges by cost (cheapest first), then keep adding an edge *only if it doesn't form a loop.*

| Step | Edge | Cost | Add? | Reason                          |
|------|------|------|------|---------------------------------|
| 1    | D–E  | 1    | ✅   | Cheapest edge                   |
| 2    | A–C  | 2    | ✅   | No loop formed                  |
| 3    | C–D  | 3    | ✅   | No loop, connects two groups    |
| 4    | A–B  | 4    | ✅   | No loop, adds B                 |
| 5    | B–D  | 5    | ❌   | Would form a loop (A-B-D-C-A)   |
| 6    | B–C  | 6    | ❌   | Would form a loop               |
| 7    | C–E  | 7    | ❌   | Would form a loop               |

---

## Key Properties to Remember

- A graph with **N nodes** will always have exactly **N − 1 edges** in its MST.
  - Example: 5 cities → **4 cables** in the MST
- MST is **not always unique** — there can be multiple valid MSTs if some edges have equal cost.
- MST always **spans all nodes** — no node is left disconnected.

---

## Popular Algorithms

| Algorithm       | Approach                              | Best For              |
|-----------------|---------------------------------------|-----------------------|
| Kruskal's       | Sort edges, add if no cycle           | Sparse graphs         |
| Prim's          | Grow tree one node at a time          | Dense graphs          |

---

## Real-World Applications

- **Network design** — laying roads, cables, pipelines at minimum cost
- **Internet routing** — finding efficient paths in a network
- **Machine learning** — clustering algorithms
- **Circuit design** — minimizing wire length on PCBs
- **City planning** — connecting utilities across locations

---

## Quick Summary

| Term            | Meaning                                      |
|-----------------|----------------------------------------------|
| Graph           | A set of nodes connected by edges            |
| Edge weight     | The cost/distance of a connection            |
| Spanning Tree   | A tree that connects all nodes               |
| Minimum         | The lowest possible total weight             |
| No cycle rule   | Adding an edge that forms a loop = rejected  |

---

*Notes generated with Claude · Topic: Data Structures & Algorithms*