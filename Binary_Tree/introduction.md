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