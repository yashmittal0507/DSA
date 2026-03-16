# 📊 Graph Problems — DSA Practice

A collection of graph problems from LeetCode with detailed solutions, handwritten notes, dry runs, and algorithm explanations.

---

## 📋 Problem Index

| #  | Problem | Difficulty | Algorithm Used | Solution | Notes |
|----|---------|------------|----------------|----------|-------|
| 1  | [797. All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/) | Medium | DFS + Backtracking | [Solution](./All_path_from_source_to_target/All_path_from_source_to_target.js) | [Notes](./All_path_from_source_to_target/graph_notes.md) |
| 2  | [332. Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | Hard | Hierholzer's Algorithm (Eulerian Path) | [Solution](./Reconstruct_itinerary/solution.js) | [Notes](./Reconstruct_itinerary/graph_notes.md) |

---

## 🧠 Key Concepts Covered

### DFS + Backtracking
- Explore all possible paths using depth-first search
- **Backtrack** by removing the last node from the path and trying the next neighbor
- Used when we need to find **all paths** from source to target

### Hierholzer's Algorithm (Eulerian Path)
- Find a path that uses **every edge exactly once**
- Uses **post-order insertion** + **reverse** to handle dead-ends gracefully
- Removes edges (via `shift()`) instead of marking nodes as visited

---

## 📁 Project Structure

```
Graphs/
├── README.md                              ← You are here
├── All_path_from_source_to_target/
│   ├── All_path_from_source_to_target.js  ← Solution
│   ├── graph_notes.md                     ← Notes + Dry Run
│   └── graph_images/                      ← Handwritten diagrams
└── Reconstruct_itinerary/
    ├── solution.js                        ← Solution
    ├── graph_notes.md                     ← Notes + Dry Run + Code Explanation
    └── graph_images/                      ← Handwritten diagrams
```

---

## 🔑 Important Findings

- In most problems involving finding **all paths**, **Backtracking** comes into picture.
- For problems requiring use of **all edges exactly once**, think **Eulerian Path** (Hierholzer's Algorithm).
- **Post-order + Reverse** is a powerful pattern to handle dead-ends in graph traversal.

---

## 📝 How to Use

1. Click on any problem in the index table above
2. Read the **Notes** for algorithm explanation and dry runs with diagrams
3. Check the **Solution** for the implementation code
4. Each notes file contains handwritten diagrams for visual understanding

---

*Happy Coding! 🚀*
