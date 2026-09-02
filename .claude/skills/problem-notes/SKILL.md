---
name: problem-notes
description: Generate detailed DSA problem notes with algorithm, code explanations, dry runs, and complexity analysis
---

## Usage

When the user asks to generate problem notes (e.g., "Solve [LeetCode URL] and add notes to [path]/notes.md"), follow the steps below.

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
     - Brute force solution must match exactly with Optimized solution but can have more time complexity and space complexity.
   - **Optimized approach** (top-down/recursive version first):
     - Algorithm steps
     - Full solution code
     - Line-by-line code explanation (every line explained)
     - Detailed dry run with ALL examples (cover every iteration)
     - Atleast 2 to 3 dry runs for Optimized approach that covers all scenarios.
     - Time and space complexity with beginner-friendly reasoning
     - Optimized solution must be derived from brute force solution with minimizing time and space complexity.
  - **Pattern identifying approach**
     - At the end of the notes ,there must be a section for identifying the problems which have similar patterns.
     - The section must have ways to help memorize similar patterns and apply them if some similar problem comes up.
4. Write brute force code to `brute_force.js` in the same directory. If `brute_force.js` doesn't exist, create it.
5. Write optimized code to `optimized_solution.js` in the same directory. If `optimized_solution.js` doesn't exist, create it.

## Guidelines

- Brute force logic must be **similar** to optimized but with more time/space complexity.
- Include **both recursive and iterative** approaches with beginner-friendly explanations.
- Dry runs must cover **every iteration** in an easy-to-understand format.
- Write **directly to files** to minimize token usage — avoid generating huge chat responses.
- All explanations must be **beginner-friendly**.
- Add a comparison table at the end for brute force vs optimized.
