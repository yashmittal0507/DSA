---
description: Generate detailed DSA problem notes with algorithm, code explanations, dry runs, and complexity analysis
---

## Usage

Run this workflow by typing `/problem-notes` in Cascade chat, followed by your request. Example:
```
/problem-notes Solve https://leetcode.com/problems/longest-univalue-path/description/ and add notes to Binary_Tree/Longest_Univalue_Path/notes.md
```

## Steps

1. Read the LeetCode problem URL provided by the user (or use known problem details).
2. Read `template.md` and existing notes in the workspace (e.g., `Graphs/Clone_Graph/notes.md`) for format reference.
3. Create/update `notes.md` in the specified directory with:
   - **Problem statement** and constraints
   - **Understanding the problem** (beginner-friendly, plain language)
   - **Building intuition using an example** — walk through a visual example BEFORE presenting any algorithm. The intuition must match exactly with the brute force and optimized solutions.
   - **Brute force approach** (recursive/top-down first, then iterative):
     - Algorithm steps
     - Full solution code
     - Line-by-line code explanation (every line explained)
     - Detailed dry run with ALL examples from LeetCode (cover every iteration)
     - Time and space complexity with beginner-friendly reasoning (how did we arrive at this?)
   - **Optimized approach** (top-down/recursive version first):
     - Algorithm steps
     - Full solution code
     - Line-by-line code explanation (every line explained)
     - Detailed dry run with ALL examples (cover every iteration)
     - Time and space complexity with beginner-friendly reasoning
4. Write brute force code to `brute_force.js` in the same directory.If ``brute_force.js` doesn't exist, create it.
5. Write optimized code to `optimized_solution.js` in the same directory.If ``optimized_solution.js` doesn't exist, create it.

## Guidelines

- Brute force logic must be **similar** to optimized but with more time/space complexity.
- Include **both recursive and iterative** approaches with beginner-friendly explanations.
- Dry runs must cover **every iteration** in an easy-to-understand format.
- Write **directly to files** to minimize token usage — avoid generating huge chat responses.
- All explanations must be **beginner-friendly**.
- Add a comparison table at the end for brute force vs optimized.
