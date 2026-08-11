### Trees Introduction
   - Tree is a non linear hierarichal data structure . For eg, In an array data is stored in contiguous memory location in a linear way, but in trees data is stored in different nodes separately so its not a linear data structure.
   - Hierarichal means that data is stored in parent-child relationship. For eg Parent is one heirarchy,child is another level heirarchy and if child has another child then that child is another level heirarchy and so on.
   
   - A node is a tree can have 0 or more children but the node will have only one parent except the root node which will have no parent.
   - A tree cannot have cycles ,For eg if a node has 2 parents than it will form a cycle.
   - There is exactly 1 path between any 2 nodes

   - No 2 parents can have same child.


### Real World Example of Trees
   - File system in a computer is a tree.
   - Family tree is a tree.
   - DOM in a web page is a tree.
   - Databases is a tree
   - Heirarichal Data

### Different type of trees

   1. **General Tree** - A tree in which a node can have any number of children.
   2. **Binary Tree** - A tree in which a node can have atmost 2 children.
   3. **Binary Search Tree** - A binary tree in which the left child is smaller than the parent and the right child is greater than the parent.
   4. **Complete Binary Tree** - A binary tree in which all the levels are completely filled except possibly the last level and the last level has all the nodes as far left as possible.
   5. **Full Binary Tree** - A binary tree in which every node has either 0 or 2 children.
   6. **Perfect Binary Tree** - A binary tree in which all the interior nodes have two children and all the leaves are at the same level.
   7. **Balanced Binary Tree** - A binary tree in which the height of the left and right subtrees of any node differ by atmost 1.


### Tree anatomy
   - ![Tree Image](tree_anatomy_diagram.png)
   - Height of the tree is 4 since the tree has 4 levels.

### Tree Representation:
   - Using Nodes and pointer.
   - root.val = will give the value of the root node.
   - root.left = will give the left child of the root node.
   - root.right = will give the right child of the root node.
   - root.right.right = will give the right child of the right child of the root node.

### Tree traversal:

   1. **Inorder Traversal** - Left -> Root -> Right
   2. **Preorder Traversal** - Root -> Left -> Right
   3. **Postorder Traversal** - Left -> Right -> Root
   4. **Level Order Traversal** - Level by Level

   E.g. ![Tree Traversal](tree_traversals.png)

---

### 🔥 Most Important Binary Tree Interview Questions (Company-wise)

> These are the most frequently asked Binary Tree / BST problems in coding interviews at top tech companies. 
> Frequency is based on aggregated LeetCode premium data, interview reports from Blind/Reddit, and GitHub repositories (2024–2025).

#### Frequency Legend
- 🔴 **Very High** — Asked 30+ times in last 12 months at that company  
- 🟠 **High** — Asked 15–30 times  
- 🟡 **Medium** — Asked 5–15 times  

---

#### 🟢 Easy Level

| # | LeetCode | Problem | Pattern | Companies & Frequency |
|---|----------|---------|---------|----------------------|
| 1 | 104 | **Maximum Depth of Binary Tree** | DFS / Recursion | 🔴 Amazon, 🔴 Google, 🟠 Meta, 🟠 Microsoft, 🟡 Bloomberg |
| 2 | 226 | **Invert Binary Tree** | Recursion | 🔴 Google, 🟠 Amazon, 🟠 Meta, 🟡 Apple, 🟡 Adobe |
| 3 | 101 | **Symmetric Tree** | Recursion / BFS | 🔴 Amazon, 🟠 Microsoft, 🟠 Bloomberg, 🟡 Google |
| 4 | 110 | **Balanced Binary Tree** | DFS (Height) | 🟠 Amazon, 🟠 Bloomberg, 🟡 Google, 🟡 Microsoft |
| 5 | 572 | **Subtree of Another Tree** | Tree Comparison | 🟠 Amazon, 🟠 Meta, 🟡 Google, 🟡 Microsoft |
| 6 | 617 | **Merge Two Binary Trees** | Recursion | 🟠 Amazon, 🟡 Google, 🟡 Microsoft |
| 7 | 108 | **Convert Sorted Array to BST** | Binary Search + Tree | 🟠 Amazon, 🟡 Microsoft, 🟡 Adobe |
| 8 | 235 | **Lowest Common Ancestor of a BST** | BST Property | 🟠 Amazon, 🟠 Meta, 🟡 Microsoft, 🟡 Bloomberg |
| 9 | 543 | **Diameter of Binary Tree** | DFS / Height | 🔴 Meta, 🔴 Google, 🟠 Amazon, 🟠 Microsoft, 🟡 Bloomberg |
| 10 | 257 | **Binary Tree Paths** | DFS / Backtracking | 🟠 Meta, 🟡 Amazon, 🟡 Google, 🟡 Apple |
| 11 | 783 | **Minimum Distance Between BST Nodes** | Inorder Traversal | 🟡 Google, 🟡 Amazon |
| 12 | 530 | **Minimum Absolute Difference in BST** | Inorder Traversal | 🟡 Google, 🟡 Amazon, 🟡 Adobe |

---

#### 🟡 Medium Level

| # | LeetCode | Problem | Pattern | Companies & Frequency |
|---|----------|---------|---------|----------------------|
| 11 | 102 | **Binary Tree Level Order Traversal** | BFS (Queue) | 🔴 Amazon, 🔴 Meta, 🟠 Microsoft, 🟠 Bloomberg, 🟡 Google |
| 12 | 236 | **Lowest Common Ancestor of a Binary Tree** | DFS / Recursion | 🔴 Meta, 🔴 Amazon, 🔴 Google, 🟠 Microsoft, 🟠 Apple |
| 13 | 98 | **Validate Binary Search Tree** | Inorder / Recursion | 🔴 Amazon, 🔴 Meta, 🟠 Google, 🟠 Bloomberg, 🟡 Microsoft |
| 14 | 199 | **Binary Tree Right Side View** | BFS / DFS | 🔴 Meta, 🟠 Amazon, 🟠 Bloomberg, 🟡 Google, 🟡 Microsoft |
| 15 | 103 | **Binary Tree Zigzag Level Order Traversal** | BFS (Deque) | 🔴 Amazon, 🟠 Bloomberg, 🟠 Microsoft, 🟡 Google, 🟡 Meta |
| 16 | 105 | **Construct Binary Tree from Preorder & Inorder** | Divide & Conquer | 🔴 Google, 🟠 Amazon, 🟠 Microsoft, 🟡 Meta, 🟡 Bloomberg |
| 17 | 114 | **Flatten Binary Tree to Linked List** | Reverse Preorder | 🟠 Amazon, 🟠 Meta, 🟠 Microsoft, 🟡 Bloomberg |
| 18 | 230 | **Kth Smallest Element in a BST** | Inorder Traversal | 🟠 Amazon, 🟠 Meta, 🟡 Google, 🟡 Bloomberg, 🟡 Adobe |
| 19 | 113 | **Path Sum II** | DFS / Backtracking | 🟠 Amazon, 🟠 Bloomberg, 🟡 Google, 🟡 Microsoft |
| 20 | 116 | **Populating Next Right Pointers in Each Node** | BFS / Constant Space | 🟠 Amazon, 🟠 Meta, 🟡 Bloomberg, 🟡 Microsoft |
| 21 | 173 | **Binary Search Tree Iterator** | Inorder (Iterative) | 🟠 Meta, 🟠 Google, 🟡 Amazon, 🟡 Bloomberg |
| 22 | 129 | **Sum Root to Leaf Numbers** | DFS / Path Tracking | 🟠 Meta, 🟡 Amazon, 🟡 Google, 🟡 Microsoft |
| 23 | 314 | **Binary Tree Vertical Order Traversal** | BFS + HashMap | 🔴 Meta, 🟠 Amazon, 🟡 Bloomberg |
| 24 | 450 | **Delete Node in a BST** | BST Manipulation | 🟠 Amazon, 🟡 Microsoft, 🟡 Google |
| 25 | 222 | **Count Complete Tree Nodes** | Binary Search + Tree | 🟠 Google, 🟡 Amazon, 🟡 Microsoft |
| 26 | 117 | **Populating Next Right Pointers in Each Node II** | BFS / Linking | 🟠 Amazon, 🟠 Microsoft, 🟡 Bloomberg, 🟡 Meta |
| 27 | 662 | **Maximum Width of Binary Tree** | BFS + Index Math | 🔴 Amazon, 🟠 Microsoft, 🟠 LinkedIn, 🟡 Bloomberg |
| 28 | 958 | **Check Completeness of a Binary Tree** | BFS Validation | 🟠 Amazon, 🟠 Google, 🟡 Microsoft |
| 29 | 687 | **Longest Univalue Path** | Post-order DFS | 🟠 Google, 🟠 Amazon, 🟡 Meta |
| 30 | 1026 | **Maximum Difference Between Node and Ancestor** | DFS (Min/Max Pass-down) | 🟡 Amazon, 🟡 Apple, 🟡 LinkedIn |
| 31 | 1382 | **Balance a Binary Search Tree** | Inorder + Build BST | 🟡 Amazon, 🟡 Microsoft |
| 32 | 1110 | **Delete Nodes And Return Forest** | DFS + HashSet | 🔴 Amazon, 🟠 Meta, 🟠 Google, 🟡 Microsoft |
| 33 | 652 | **Find Duplicate Subtrees** | Serialization + HashMap | 🟠 Google, 🟠 Amazon, 🟡 Microsoft |
| 34 | 979 | **Distribute Coins in Binary Tree** | Post-order DFS / Greedy | 🟠 Google, 🟠 Meta, 🟡 Amazon |
| 35 | 1448 | **Count Good Nodes in Binary Tree** | DFS (Max Pass-down) | 🟠 Amazon, 🟠 Microsoft, 🟡 Bloomberg |
| 36 | 545 | **Boundary of Binary Tree** | Multi-traversal | 🔴 Amazon, 🟠 Meta, 🟠 Microsoft, 🟠 LinkedIn |
| 37 | 2096 | **Step-By-Step Directions From a Binary Tree Node to Another** | LCA + Path Building | 🟠 Microsoft, 🟡 Amazon, 🟡 Google |

---

#### 🔴 Hard Level

| # | LeetCode | Problem | Pattern | Companies & Frequency |
|---|----------|---------|---------|----------------------|
| 26 | 124 | **Binary Tree Maximum Path Sum** | Post-order DFS / DP | 🔴 Meta, 🔴 Google, 🔴 Amazon, 🟠 Microsoft, 🟠 Bloomberg |
| 27 | 297 | **Serialize and Deserialize Binary Tree** | DFS / BFS + String | 🔴 Amazon, 🔴 Google, 🟠 Meta, 🟠 Microsoft, 🟠 Bloomberg, 🟡 Adobe |

---

### 📊 Company-Specific Focus Areas

| Company | Top Focus Areas | Must-Do Problems |
|---------|----------------|-----------------|
| **Amazon** | Level-order traversals, Path sums, BST operations | #102, #98, #236, #103, #297, #124 |
| **Google** | Tree construction, LCA, Serialize/Deserialize | #105, #236, #297, #124, #543, #230 |
| **Meta (Facebook)** | Tree manipulation, Max path sum, Vertical order | #236, #124, #199, #314, #543, #98 |
| **Microsoft** | BST validation, Tree DP, Zigzag traversal | #98, #103, #105, #114, #236 |
| **Bloomberg** | Level-order variants, BST iterators, Symmetric tree | #102, #103, #173, #101, #98 |
| **Apple** | LCA, Tree paths, Invert tree | #236, #257, #226, #572 |
| **Adobe** | BST basics, Kth smallest, Sorted array to BST | #108, #230, #226, #297 |

---

### 📋 Recommended Study Order

> Start with Easy → Medium → Hard. Within each level, follow this priority:

**Phase 1: Foundation (Easy — Do first)**
1. Maximum Depth of Binary Tree (#104)
2. Invert Binary Tree (#226)
3. Symmetric Tree (#101)
4. Diameter of Binary Tree (#543)
5. Balanced Binary Tree (#110)

**Phase 2: Core Patterns (Medium — Most interview questions come from here)**
1. Binary Tree Level Order Traversal (#102)
2. Validate Binary Search Tree (#98)
3. Lowest Common Ancestor (#236)
4. Binary Tree Right Side View (#199)
5. Construct Binary Tree from Preorder & Inorder (#105)
6. Kth Smallest Element in a BST (#230)
7. Binary Tree Zigzag Level Order (#103)
8. Flatten Binary Tree to Linked List (#114)
9. Binary Tree Vertical Order Traversal (#314)
10. Path Sum II (#113)

**Phase 3: Advanced (Hard — For FAANG-level prep)**
1. Binary Tree Maximum Path Sum (#124)
2. Serialize and Deserialize Binary Tree (#297)

---

### 🗓️ Week-Wise Practice Plan

> A 5-week structured plan moving from fundamentals → patterns → mastery.
> Aim for **2–3 problems/day**, ~5 days/week. After solving, revisit a week later for spaced repetition.
> For each problem: (1) attempt brute-force, (2) optimize, (3) write iterative variant where applicable, (4) note the pattern.

---

#### 📅 Week 1 — Traversals & Tree Fundamentals

**Goal:** Master the 4 traversals (recursive + iterative) and basic tree properties. These unlock every other tree problem.

| Day | # | Problem | Pattern | Level | Frequency | Link | Completed Status |
|-----|---|---------|---------|-------|-----------|------|------------------|
| 1 | 144 | Binary Tree Preorder Traversal | DFS (Root-L-R) | Easy | 🟡 Medium | [LeetCode 144](https://leetcode.com/problems/binary-tree-preorder-traversal/) |  ✅ |
| 1 | 94  | Binary Tree Inorder Traversal | DFS (L-Root-R) | Easy | 🟡 Medium | [LeetCode 94](https://leetcode.com/problems/binary-tree-inorder-traversal/) | ✅ |
| 2 | 145 | Binary Tree Postorder Traversal | DFS (L-R-Root) | Easy | 🟡 Medium | [LeetCode 145](https://leetcode.com/problems/binary-tree-postorder-traversal/) | ✅ |
| 2 | 102 | Binary Tree Level Order Traversal | BFS (Queue) | Medium | 🔴 Very High | [LeetCode 102](https://leetcode.com/problems/binary-tree-level-order-traversal/) | ✅ |
| 3 | 104 | Maximum Depth of Binary Tree | DFS / Recursion | Easy | 🔴 Very High | [LeetCode 104](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | ✅ |
| 3 | 111 | Minimum Depth of Binary Tree | BFS / DFS | Easy | 🟡 Medium | [LeetCode 111](https://leetcode.com/problems/minimum-depth-of-binary-tree/) | ✅ |
| 4 | 226 | Invert Binary Tree | Recursion | Easy | 🔴 Very High | [LeetCode 226](https://leetcode.com/problems/invert-binary-tree/) | ✅ |
| 4 | 100 | Same Tree | Tree Comparison | Easy | 🟡 Medium | [LeetCode 100](https://leetcode.com/problems/same-tree/) | ✅ |
| 5 | 101 | Symmetric Tree | Recursion / BFS | Easy | 🔴 Very High | [LeetCode 101](https://leetcode.com/problems/symmetric-tree/) | ✅ |
| 5 | 543 | Diameter of Binary Tree | DFS / Height | Easy | 🔴 Very High | [LeetCode 543](https://leetcode.com/problems/diameter-of-binary-tree/) | ✅ |

**Week 1 Checkpoint:** You should be able to write iterative pre/in/post-order traversals from scratch in under 10 minutes.

---

#### 📅 Week 2 — Tree Properties & Path Problems

**Goal:** Practice "compute something while traversing" — height, balance, path sums. Key insight: post-order returns info up the tree.

| Day | # | Problem | Pattern | Level | Frequency | Link | Completed Status |
|-----|---|---------|---------|-------|-----------|------|------------------|
| 1 | 110 | Balanced Binary Tree | DFS (Height) | Easy | 🟠 High | [LeetCode 110](https://leetcode.com/problems/balanced-binary-tree/) | ✅ |
| 1 | 572 | Subtree of Another Tree | Tree Comparison | Easy | 🟠 High | [LeetCode 572](https://leetcode.com/problems/subtree-of-another-tree/) | ✅ |
| 2 | 617 | Merge Two Binary Trees | Recursion | Easy | 🟠 High | [LeetCode 617](https://leetcode.com/problems/merge-two-binary-trees/) | ✅ |
| 2 | 112 | Path Sum | DFS | Easy | 🟡 Medium | [LeetCode 112](https://leetcode.com/problems/path-sum/) | ✅ |
| 3 | 113 | Path Sum II | DFS / Backtracking | Medium | 🟠 High | [LeetCode 113](https://leetcode.com/problems/path-sum-ii/) | ✅ |
| 3 | 257 | Binary Tree Paths | DFS / Backtracking | Easy | 🟠 High | [LeetCode 257](https://leetcode.com/problems/binary-tree-paths/) | ✅ |
| 3 | 1448 | Count Good Nodes in Binary Tree 🆕 | DFS (Max Pass-down) | Medium | 🟠 High | [LeetCode 1448](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | ✅ |
| 4 | 129 | Sum Root to Leaf Numbers | DFS / Path Tracking | Medium | 🟠 High | [LeetCode 129](https://leetcode.com/problems/sum-root-to-leaf-numbers/) | ✅ |
| 4 | 404 | Sum of Left Leaves | DFS | Easy | 🟡 Medium | [LeetCode 404](https://leetcode.com/problems/sum-of-left-leaves/) | ✅ |
| 4 | 1026 | Maximum Difference Between Node and Ancestor 🆕 | DFS (Min/Max Pass-down) | Medium | 🟡 Medium | [LeetCode 1026](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/) | ❌ |
| 5 | 437 | Path Sum III | Prefix Sum + DFS | Medium | 🟡 Medium | [LeetCode 437](https://leetcode.com/problems/path-sum-iii/) | ✅ |
| 5 | 988 | Smallest String Starting From Leaf | DFS | Medium | 🟡 Medium | [LeetCode 988](https://leetcode.com/problems/smallest-string-starting-from-leaf/) | ❌ |
| 5 | 687 | Longest Univalue Path 🆕 | Post-order DFS | Medium | 🟠 High | [LeetCode 687](https://leetcode.com/problems/longest-univalue-path/) | ❌ |

**Week 2 Checkpoint:** Recognize "return value vs. global accumulator" — diameter (#543) is the canonical example.

---

#### 📅 Week 3 — BFS, Views & BST Basics

**Goal:** Level-order patterns and BST property exploitation (sorted via inorder).

| Day | # | Problem | Pattern | Level | Frequency | Link | Completed Status |
|-----|---|---------|---------|-------|-----------|------|------------------|
| 1 | 199 | Binary Tree Right Side View | BFS / DFS | Medium | 🔴 Very High | [LeetCode 199](https://leetcode.com/problems/binary-tree-right-side-view/) | ❌ |
| 1 | 103 | Binary Tree Zigzag Level Order Traversal | BFS (Deque) | Medium | 🔴 Very High | [LeetCode 103](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | ❌ |
| 1 | 662 | Maximum Width of Binary Tree 🆕 | BFS + Index Math | Medium | 🔴 Very High | [LeetCode 662](https://leetcode.com/problems/maximum-width-of-binary-tree/) | ❌ |
| 2 | 107 | Binary Tree Level Order Traversal II | BFS | Medium | 🟡 Medium | [LeetCode 107](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/) | ❌ |
| 2 | 637 | Average of Levels in Binary Tree | BFS | Easy | 🟡 Medium | [LeetCode 637](https://leetcode.com/problems/average-of-levels-in-binary-tree/) | ❌ |
| 2 | 958 | Check Completeness of a Binary Tree 🆕 | BFS Validation | Medium | 🟠 High | [LeetCode 958](https://leetcode.com/problems/check-completeness-of-a-binary-tree/) | ❌ |
| 3 | 314 | Binary Tree Vertical Order Traversal | BFS + HashMap | Medium | 🔴 Very High | [LeetCode 314](https://leetcode.com/problems/binary-tree-vertical-order-traversal/) | ❌ |
| 3 | 116 | Populating Next Right Pointers in Each Node | BFS / Constant Space | Medium | 🟠 High | [LeetCode 116](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/) | ❌ |
| 3 | 117 | Populating Next Right Pointers in Each Node II 🆕 | BFS / Linking | Medium | 🟠 High | [LeetCode 117](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) | ❌ |
| 4 | 98  | Validate Binary Search Tree | Inorder / Recursion | Medium | 🔴 Very High | [LeetCode 98](https://leetcode.com/problems/validate-binary-search-tree/) | ❌ |
| 4 | 700 | Search in a Binary Search Tree | BST Property | Easy | 🟡 Medium | [LeetCode 700](https://leetcode.com/problems/search-in-a-binary-search-tree/) | ❌ |
| 4 | 530 | Minimum Absolute Difference in BST 🆕 | Inorder Traversal | Easy | 🟡 Medium | [LeetCode 530](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) | ❌ |
| 5 | 701 | Insert into a Binary Search Tree | BST Manipulation | Medium | 🟡 Medium | [LeetCode 701](https://leetcode.com/problems/insert-into-a-binary-search-tree/) | ❌ |
| 5 | 230 | Kth Smallest Element in a BST | Inorder Traversal | Medium | 🟠 High | [LeetCode 230](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | ❌ |
| 5 | 783 | Minimum Distance Between BST Nodes 🆕 | Inorder Traversal | Easy | 🟡 Medium | [LeetCode 783](https://leetcode.com/problems/minimum-distance-between-bst-nodes/) | ❌ |

**Week 3 Checkpoint:** Inorder of a BST is sorted — use this for #98, #230, and #173.

---

#### 📅 Week 4 — LCA, Construction & Advanced BST

**Goal:** High-frequency interview patterns: ancestors, building trees from arrays, BST manipulation.

| Day | # | Problem | Pattern | Level | Frequency | Link | Completed Status |
|-----|---|---------|---------|-------|-----------|------|------------------|
| 1 | 235 | Lowest Common Ancestor of a BST | BST Property | Medium | 🟠 High | [LeetCode 235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | ❌ |
| 1 | 236 | Lowest Common Ancestor of a Binary Tree | DFS / Recursion | Medium | 🔴 Very High | [LeetCode 236](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) | ❌ |
| 2 | 1644 | LCA of Binary Tree II (nodes may not exist) | DFS | Medium | 🟡 Medium | [LeetCode 1644](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/) | ❌ |
| 2 | 108 | Convert Sorted Array to BST | Binary Search + Tree | Easy | 🟠 High | [LeetCode 108](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | ❌ |
| 2 | 1382 | Balance a Binary Search Tree 🆕 | Inorder + Build BST | Medium | 🟡 Medium | [LeetCode 1382](https://leetcode.com/problems/balance-a-binary-search-tree/) | ❌ |
| 3 | 105 | Construct Binary Tree from Preorder & Inorder | Divide & Conquer | Medium | 🔴 Very High | [LeetCode 105](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | ❌ |
| 3 | 106 | Construct Binary Tree from Inorder & Postorder | Divide & Conquer | Medium | 🟡 Medium | [LeetCode 106](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) | ❌ |
| 4 | 173 | Binary Search Tree Iterator | Inorder (Iterative) | Medium | 🟠 High | [LeetCode 173](https://leetcode.com/problems/binary-search-tree-iterator/) | ❌ |
| 4 | 450 | Delete Node in a BST | BST Manipulation | Medium | 🟠 High | [LeetCode 450](https://leetcode.com/problems/delete-node-in-a-bst/) | ❌ |
| 4 | 1110 | Delete Nodes And Return Forest 🆕 | DFS + HashSet | Medium | 🔴 Very High | [LeetCode 1110](https://leetcode.com/problems/delete-nodes-and-return-forest/) | ❌ |
| 5 | 114 | Flatten Binary Tree to Linked List | Reverse Preorder | Medium | 🟠 High | [LeetCode 114](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) | ❌ |
| 5 | 222 | Count Complete Tree Nodes | Binary Search + Tree | Easy | 🟠 High | [LeetCode 222](https://leetcode.com/problems/count-complete-tree-nodes/) | ❌ |
| 5 | 545 | Boundary of Binary Tree 🆕 | Multi-traversal | Medium | 🔴 Very High | [LeetCode 545](https://leetcode.com/problems/boundary-of-binary-tree/) | ❌ |

**Week 4 Checkpoint:** LCA of generic binary tree (#236) — the recursive 4-line solution is a must-memorize.

---

#### 📅 Week 5 — Hard Problems & Mock Interview Round

**Goal:** Tackle FAANG-tier hards and revisit weak areas. Time-box each problem to 30–40 minutes before reading hints.

| Day | # | Problem | Pattern | Level | Frequency | Link | Completed Status |
|-----|---|---------|---------|-------|-----------|------|------------------|
| 1 | 124 | Binary Tree Maximum Path Sum | Post-order DFS / DP | Hard | 🔴 Very High | [LeetCode 124](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | ❌ |
| 2 | 297 | Serialize and Deserialize Binary Tree | DFS / BFS + String | Hard | 🔴 Very High | [LeetCode 297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | ❌ |
| 2 | 652 | Find Duplicate Subtrees 🆕 | Serialization + HashMap | Medium | 🟠 High | [LeetCode 652](https://leetcode.com/problems/find-duplicate-subtrees/) | ❌ |
| 3 | 449 | Serialize and Deserialize BST | BST Property + Preorder | Medium | 🟡 Medium | [LeetCode 449](https://leetcode.com/problems/serialize-and-deserialize-bst/) | ❌ |
| 3 | 968 | Binary Tree Cameras | Greedy + Post-order DFS | Hard | 🟡 Medium | [LeetCode 968](https://leetcode.com/problems/binary-tree-cameras/) | ❌ |
| 4 | 337 | House Robber III | Tree DP | Medium | 🟡 Medium | [LeetCode 337](https://leetcode.com/problems/house-robber-iii/) | ❌ |
| 4 | 1373 | Maximum Sum BST in Binary Tree | Post-order DFS | Hard | 🟡 Medium | [LeetCode 1373](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/) | ❌ |
| 4 | 979 | Distribute Coins in Binary Tree 🆕 | Post-order DFS / Greedy | Medium | 🟠 High | [LeetCode 979](https://leetcode.com/problems/distribute-coins-in-binary-tree/) | ❌ |
| 5 | 2096 | Step-By-Step Directions Between Tree Nodes 🆕 | LCA + Path Building | Medium | 🟠 High | [LeetCode 2096](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/) | ❌ |
| 5 | — | **Mock round:** Re-solve #102, #236, #98, #105, #124 under timer (20 min each) | Mixed | — | — | — | ❌ |

**Week 5 Checkpoint:** You can articulate the recursion contract ("what does this function return for a subtree?") before writing code.

---

### 🎯 Daily Routine (Suggested)

1. **Warm-up (10 min):** Re-solve a problem from 7 days ago without looking at notes.
2. **Main problems (60–90 min):** 2 new problems following the week's plan.
3. **Review (10 min):** Update `notes.md` for the pattern — *what was the trick?* in one sentence.
4. **Weekly:** On day 6 or 7, re-solve the 3 hardest problems from the week.

### ⚠️ Common Pitfalls to Watch For

- Forgetting the **base case** (`if not root: return ...`) — every tree recursion needs one.
- Confusing **height** (edges) vs **depth** (nodes from root) — read problem statements carefully.
- For BST problems, forgetting that **inorder gives sorted order** — often the simplest solution.
- For #236 (LCA), trying to track parents instead of using the elegant recursive pattern.
- For construction problems (#105/#106), not using a hashmap for inorder index lookup → O(n²) instead of O(n).