# 79. Word Search

**Difficulty:** Medium &nbsp; | &nbsp; **Pattern:** Backtracking / DFS on Grid &nbsp; | &nbsp; **Companies:** Amazon, Google, Microsoft, Meta, Bloomberg

---

## 1. Problem Statement

Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid.

The word can be constructed from letters of **sequentially adjacent cells**, where adjacent cells are **horizontally or vertically** neighboring. The **same letter cell may not be used more than once**.

### Constraints

- `m == board.length`
- `n == board[i].length`
- `1 <= m, n <= 6`
- `1 <= word.length <= 15`
- `board` and `word` consist of only lowercase and uppercase English letters.

---

## 2. Understanding the Problem (Plain English)

Imagine you have a grid of letters (like a crossword puzzle). You are given a word. You need to check if you can **trace out** that word on the grid by:

- Starting at **any** cell
- Moving **only** up, down, left, or right (no diagonals)
- **Never reusing** the same cell in a single path

You are NOT looking for the word in a straight line — the path can **bend and turn** like a snake.

### Simple Analogy

Think of it like placing your finger on a letter in the grid. If it matches the first letter of the word, you slide your finger to an adjacent cell for the next letter, then the next, and so on. You can't lift your finger and jump — only slide to neighbors. And you can't touch the same cell twice.

---

## 3. Examples from LeetCode

### Example 1

```
Input:
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCCED"

Output: true
```

**Why?** We can trace the path:

```
(0,0)A → (0,1)B → (0,2)C → (1,2)C → (2,2)E → (2,1)D
```

```
[A] [B] [C]  E
 S   F  [C]  S
 A  [D] [E]  E
```

Each letter matches, cells are adjacent, no cell is reused → **true**

### Example 2

```
Input:
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "SEE"

Output: true
```

**Why?** Path: `(1,3)S → (2,3)E → (2,2)E`

```
 A   B   C   E
 S   F   C  [S]
 A   D  [E] [E]
```

### Example 3

```
Input:
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCB"

Output: false
```

**Why?** A→B→C works, but then we need B again. The only B is at (0,1) which we already used! We can't reuse it. → **false**

---

## 4. Building Intuition with an Example

Let's think step by step with Example 1: `word = "ABCCED"`

**Step 1: Where can the word start?**

The first letter is `'A'`. Scan the grid for all cells containing `'A'`:
- (0,0) = 'A'
- (2,0) = 'A'

So we have **2 possible starting points**. We try each one.

**Step 2: Try starting from (0,0) = 'A'**

We need the 2nd letter `'B'`. Check all 4 neighbors of (0,0):
- UP (-1,0): out of bounds
- DOWN (1,0) = 'S': S ≠ B
- LEFT (0,-1): out of bounds
- RIGHT (0,1) = 'B': B = B ✅ → move there!

**Step 3: At (0,1) = 'B', need 3rd letter 'C'**

Check neighbors (can't go back to (0,0) — already used):
- UP (-1,1): out of bounds
- DOWN (1,1) = 'F': F ≠ C
- LEFT (0,0): already used
- RIGHT (0,2) = 'C': C = C ✅ → move there!

**Step 4: At (0,2) = 'C', need 4th letter 'C'**

Check neighbors:
- UP (-1,2): out of bounds
- DOWN (1,2) = 'C': C = C ✅ → move there!
- LEFT (0,1): already used
- RIGHT (0,3) = 'E': E ≠ C

**Step 5: At (1,2) = 'C', need 5th letter 'E'**

Check neighbors:
- UP (0,2): already used
- DOWN (2,2) = 'E': E = E ✅ → move there!
- LEFT (1,1) = 'F': F ≠ E
- RIGHT (1,3) = 'S': S ≠ E

**Step 6: At (2,2) = 'E', need 6th (last) letter 'D'**

Check neighbors:
- UP (1,2): already used
- DOWN (3,2): out of bounds
- LEFT (2,1) = 'D': D = D ✅ → move there!
- RIGHT (2,3) = 'E': E ≠ D

**Step 7: At (2,1) = 'D', we matched all 6 letters! → return true!**

**What we just did IS the algorithm:**

1. Try every cell as a starting point
2. From each cell, try to match the word letter by letter using DFS
3. At each step, check all 4 neighbors for the next letter
4. Keep track of which cells are already used in the current path
5. If we match all letters → return true
6. If a path fails → **backtrack** (go back and try a different direction)

This is called **Backtracking** — we explore a path, and if it doesn't work, we undo our choice and try another.

---

## 5. Brute Force — Recursive DFS (with Visited Set)

### Algorithm

```
1. For each cell (r, c) in the grid:
     If board[r][c] == word[0]:
       Create a NEW visited set, add (r,c) to it
       If DFS(r, c, 0, visited) returns true → return true
2. If no starting cell works → return false

DFS(r, c, index, visited):
   1. If index == word.length → return true  (all letters matched!)
   2. If r or c is OUT OF BOUNDS → return false
   3. If (r,c) is in visited → return false  (can't reuse)
   4. If board[r][c] != word[index] → return false  (letter doesn't match)
   5. Add (r,c) to visited
   6. Try all 4 directions:
        If DFS(r-1, c, index+1, visited) → return true
        If DFS(r+1, c, index+1, visited) → return true
        If DFS(r, c-1, index+1, visited) → return true
        If DFS(r, c+1, index+1, visited) → return true
   7. Remove (r,c) from visited  ← BACKTRACK
   8. Return false  (none of the 4 directions worked)
```

> **Why is this brute force?** We use a `Set` to track visited cells. This Set uses string keys like `"r,c"` which are expensive to create and hash. The optimized solution avoids this overhead entirely.

### Brute Force Code (Recursive)

```js
var exist = function (board, word) {
    // Get dimensions of the board
    const m = board.length;
    const n = board[0].length;

    // DFS function: tries to match word[index...] starting from (r, c)
    const dfs = (r, c, index, visited) => {
        // BASE CASE: all characters matched successfully
        if (index === word.length) return true;

        // OUT OF BOUNDS check
        if (r < 0 || r >= m || c < 0 || c >= n) return false;

        // ALREADY VISITED in current path — can't reuse
        if (visited.has(`${r},${c}`)) return false;

        // LETTER MISMATCH — this cell doesn't have the letter we need
        if (board[r][c] !== word[index]) return false;

        // Mark this cell as visited in current path
        visited.add(`${r},${c}`);

        // Try all 4 directions with the NEXT character
        const found =
            dfs(r - 1, c, index + 1, visited) || // UP
            dfs(r + 1, c, index + 1, visited) || // DOWN
            dfs(r, c - 1, index + 1, visited) || // LEFT
            dfs(r, c + 1, index + 1, visited);   // RIGHT

        // BACKTRACK: unmark this cell so other paths can use it
        visited.delete(`${r},${c}`);

        return found;
    };

    // Try every cell as a possible starting point
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            // Only start DFS if first letter matches
            if (board[r][c] === word[0]) {
                if (dfs(r, c, 0, new Set())) return true;
            }
        }
    }

    // No starting cell could form the word
    return false;
};
```

### Brute Force Code Explanation

```js
const m = board.length;
const n = board[0].length;
```
- `m` = number of rows, `n` = number of columns.

---

```js
const dfs = (r, c, index, visited) => {
```
- `r, c` = current cell position. `index` = which character in `word` we're trying to match. `visited` = Set of cells already used in the current path.

---

```js
if (index === word.length) return true;
```
- If `index` equals the word length, we've matched every character → **success!** This is checked BEFORE the bounds/visited/letter checks because if we've already matched all characters, we don't care about the current cell.

---

```js
if (r < 0 || r >= m || c < 0 || c >= n) return false;
```
- If the cell is outside the grid → dead end.

---

```js
if (visited.has(`${r},${c}`)) return false;
```
- If this cell is already part of our current path → can't reuse it. We convert `(r,c)` to a string `"r,c"` for the Set. **This string creation is the main overhead of the brute force approach.**

---

```js
if (board[r][c] !== word[index]) return false;
```
- If the letter at this cell doesn't match the letter we need → wrong path.

---

```js
visited.add(`${r},${c}`);
```
- Mark this cell as used in the current path.

---

```js
const found =
    dfs(r - 1, c, index + 1, visited) ||
    dfs(r + 1, c, index + 1, visited) ||
    dfs(r, c - 1, index + 1, visited) ||
    dfs(r, c + 1, index + 1, visited);
```
- Try all 4 neighbors with `index + 1` (next character). The `||` short-circuits — if UP finds the word, we don't bother checking DOWN, LEFT, RIGHT.

---

```js
visited.delete(`${r},${c}`);
```
- **BACKTRACK**: After exploring all directions from this cell, remove it from visited. This is crucial — if this path fails, other paths starting from different cells should be able to use this cell.

---

```js
return found;
```
- Return whether any direction successfully matched the rest of the word.

---

```js
for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
        if (board[r][c] === word[0]) {
            if (dfs(r, c, 0, new Set())) return true;
        }
    }
}
```
- Scan every cell. If it matches the first letter, start a DFS from there with a **fresh** visited Set. If DFS returns true → the word exists.

---

```js
return false;
```
- If no starting cell works → word doesn't exist in the grid.

---

### Brute Force Dry Run — Example 1

```
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCCED"
m = 3, n = 4
```

**Main loop scans for first letter 'A':**

- (0,0) = 'A' ✅ → Start DFS here

---

**DFS(0, 0, index=0, visited={})**

```
index=0, word[0]='A', board[0][0]='A' → MATCH ✅
visited = {"0,0"}
```

Try UP(-1,0): out of bounds → false
Try DOWN(1,0):

---

**DFS(1, 0, index=1, visited={"0,0"})**

```
index=1, word[1]='B', board[1][0]='S' → MISMATCH ❌ → return false
```

Back at (0,0), try LEFT(0,-1): out of bounds → false
Try RIGHT(0,1):

---

**DFS(0, 1, index=1, visited={"0,0"})**

```
index=1, word[1]='B', board[0][1]='B' → MATCH ✅
visited = {"0,0", "0,1"}
```

Try UP(-1,1): out of bounds → false
Try DOWN(1,1):

---

**DFS(1, 1, index=2, visited={"0,0","0,1"})**

```
index=2, word[2]='C', board[1][1]='F' → MISMATCH ❌ → return false
```

Back at (0,1), try LEFT(0,0): visited ❌ → false
Try RIGHT(0,2):

---

**DFS(0, 2, index=2, visited={"0,0","0,1"})**

```
index=2, word[2]='C', board[0][2]='C' → MATCH ✅
visited = {"0,0", "0,1", "0,2"}
```

Try UP(-1,2): out of bounds → false
Try DOWN(1,2):

---

**DFS(1, 2, index=3, visited={"0,0","0,1","0,2"})**

```
index=3, word[3]='C', board[1][2]='C' → MATCH ✅
visited = {"0,0", "0,1", "0,2", "1,2"}
```

Try UP(0,2): visited ❌ → false
Try DOWN(2,2):

---

**DFS(2, 2, index=4, visited={"0,0","0,1","0,2","1,2"})**

```
index=4, word[4]='E', board[2][2]='E' → MATCH ✅
visited = {"0,0", "0,1", "0,2", "1,2", "2,2"}
```

Try UP(1,2): visited ❌ → false
Try DOWN(3,2): out of bounds → false
Try LEFT(2,1):

---

**DFS(2, 1, index=5, visited={"0,0","0,1","0,2","1,2","2,2"})**

```
index=5, word[5]='D', board[2][1]='D' → MATCH ✅
visited = {"0,0", "0,1", "0,2", "1,2", "2,2", "2,1"}
```

Now index+1 = 6 = word.length → next recursive call will hit base case!

Try UP(1,1) → DFS(1, 1, index=6, ...):

```
index=6 === word.length(6) → return TRUE! 🎉
```

**The `true` propagates all the way back up the call stack:**
DFS(2,1) → true → DFS(2,2) → true → DFS(1,2) → true → DFS(0,2) → true → DFS(0,1) → true → DFS(0,0) → true → main loop returns **true**

**Path found:** `(0,0)A → (0,1)B → (0,2)C → (1,2)C → (2,2)E → (2,1)D` ✅

---

### Brute Force Dry Run — Example 3 (returns false)

```
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCB"
m = 3, n = 4
```

**Main loop finds 'A' at (0,0):**

**DFS(0,0, index=0):** A=A ✅, visited={"0,0"}
→ **DFS(0,1, index=1):** B=B ✅, visited={"0,0","0,1"}
  → **DFS(0,2, index=2):** C=C ✅, visited={"0,0","0,1","0,2"}
    → Need 'B' (index=3). Check neighbors:
      - UP(-1,2): out of bounds → false
      - DOWN(1,2): board[1][2]='C' ≠ 'B' → false
      - LEFT(0,1): visited! → false
      - RIGHT(0,3): board[0][3]='E' ≠ 'B' → false
    → **All 4 directions failed → BACKTRACK** → delete "0,2" from visited → return false
  → Back at (0,1): DFS(1,1, index=2): board[1][1]='F' ≠ 'C' → false
  → LEFT(0,0): visited → false
  → **BACKTRACK** → delete "0,1" → return false
→ Back at (0,0): all directions fail → BACKTRACK → return false

**Main loop finds 'A' at (2,0):**

**DFS(2,0, index=0):** A=A ✅, visited={"2,0"}
→ Need 'B'. Neighbors: UP(1,0)='S'❌, DOWN(3,0)=OOB, LEFT(2,-1)=OOB, RIGHT(2,1)='D'❌
→ All fail → BACKTRACK → return false

**No more 'A' cells → return false** ✅

---

### Brute Force Time and Space Complexity

> **Notation:** Let `L = word.length` (the number of characters in the word we are searching for).

**Time Complexity: O(m × n × 4^L)**

- We try each of the `m × n` cells as a starting point.
- From each starting cell, DFS explores up to 4 directions at each step.
- **How we arrived at this:**
  - Yes, the grid itself is a **graph** (cells are connected to their neighbors). But when we run DFS from a starting cell, the **recursive calls** fan out in a tree-like shape — this is called the **recursion tree** (or call tree). It's not a data structure we build; it's the shape of how our function calls branch out.
  - At the 1st letter, we make up to 4 recursive calls (one per direction).
  - At the 2nd letter, each of those 4 calls makes up to 4 more recursive calls.
  - At the 3rd letter, each of those makes up to 4 more… and so on.
  - This branching continues for `L` levels (one level per character in the word).
  - So the total number of recursive calls from one starting cell = `4 × 4 × 4 × ... (L times)` = **4^L**.
  - Since we repeat this from each of the `m × n` starting cells: **O(m × n × 4^L)**.

> **Note:** In practice, it's closer to O(m × n × 3^L) because we can't go back to where we came from (1 direction is always the parent cell we just visited), but with the visited Set overhead, the constant factor is higher.

**Space Complexity: O(L)**

- The `visited` Set can store up to `L` entries (one per character matched so far, since that's the max path length). We store strings like `"r,c"`, each consuming memory.
- The recursion stack goes up to `L` deep (one frame per character).
- Since `L` can be up to 15 (per constraints), this is bounded. In a hypothetical worst case where `L` could equal `m × n` (word uses every cell), space would be O(m × n).
- **How we arrived at this:** The visited Set grows by 1 with each recursive call and shrinks by 1 on backtrack. Its maximum size at any point = the current depth of recursion = number of characters matched so far, which is at most `L`. The recursion depth is also `L`. So space = **O(L)**.

---

## 6. Optimized Solution — Recursive Backtracking (Top-Down, In-Place Marking)

### How is this different from brute force?

The logic is **exactly the same** — try every cell, DFS in 4 directions, backtrack if stuck. The only difference:

| Brute Force | Optimized |
|---|---|
| Uses a `visited` Set with string keys `"r,c"` | Modifies the board cell to `'#'` temporarily |
| Set operations: `.has()`, `.add()`, `.delete()` — each creates a string | Board modification: `board[r][c] = '#'` — O(1) operation |
| Extra O(L) space for the Set | No extra space (modifies board in-place) |
| String creation + hashing overhead | Direct array access — much faster |

**Key insight:** Instead of maintaining a separate data structure to track visited cells, we **temporarily modify** the board cell to a character that can't match any letter (like `'#'`). After exploring, we **restore** the original character. This is the classic backtracking trick.

### Algorithm

```
1. For each cell (r, c) in the grid:
     If board[r][c] == word[0]:
       If DFS(r, c, 0) returns true → return true
2. Return false

DFS(r, c, index):
   1. If index == word.length → return true
   2. If r or c is OUT OF BOUNDS → return false
   3. If board[r][c] != word[index] → return false  (also catches '#' visited cells)
   4. Save board[r][c] in a temp variable
   5. Set board[r][c] = '#'  ← mark as visited
   6. Try all 4 directions:
        found = DFS(r-1,c,index+1) || DFS(r+1,c,index+1) || DFS(r,c-1,index+1) || DFS(r,c+1,index+1)
   7. Restore board[r][c] = temp  ← BACKTRACK
   8. Return found
```

### Optimized Solution Code (Recursive)

```js
var exist = function (board, word) {
    const rows = board.length;
    const columns = board[0].length;

    const dfs = (r, c, wordIndex) => {
        // BASE CASE: all characters matched
        if (wordIndex === word.length) return true;

        // LETTER MISMATCH (also catches visited cells marked as '#')
        if (board[r][c] !== word[wordIndex]) return false;

        // If we just matched the LAST character, no need to explore further
        if (wordIndex === word.length - 1) return true;

        // Save the current character before marking
        let temp = board[r][c];

        // Mark as visited by replacing with a non-letter character
        board[r][c] = '#';

        // Try all 4 directions with the NEXT character
        const dir = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (const [dr, dc] of dir) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nc >= 0 && nr < rows && nc < columns) {
                if (dfs(nr, nc, wordIndex + 1)) {
                    // BACKTRACK: restore before returning
                    board[r][c] = temp;
                    return true;
                }
            }
        }

        // BACKTRACK: restore the original character
        board[r][c] = temp;
        return false;
    };

    // Try every cell as a possible starting point
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            if (dfs(r, c, 0)) return true;
        }
    }
    return false;
};
```

### Optimized Solution Code Explanation

```js
const rows = board.length;
const columns = board[0].length;
```
- Store grid dimensions.

---

```js
const dfs = (r, c, wordIndex) => {
```
- DFS takes position `(r,c)` and `wordIndex` (which character we're matching). **No visited parameter!** That's the key difference — we use the board itself.

---

```js
if (wordIndex === word.length) return true;
```
- All characters matched → word found!

---

```js
if (board[r][c] !== word[wordIndex]) return false;
```
- If the cell doesn't have the letter we need → fail. **This also handles visited cells** because visited cells are marked as `'#'`, which won't match any letter in the word.
- **No separate bounds check needed** — bounds are checked by the caller before making the recursive call (see direction loop below).

---

```js
if (wordIndex === word.length - 1) return true;
```
- We just matched the current character above. If this was the **last** character of the word, we're done — no need to explore neighbors. **Why is this needed?** Because we check bounds *before* recursing (in the direction loop), so if the last matched cell has no valid neighbors (e.g. a 1×1 grid), we'd never reach the `wordIndex === word.length` base case and incorrectly return `false`.

**Concrete example — 1×1 board `[["A"]]`, word = `"A"`:**

- `dfs(0, 0, 0)` is called → `board[0][0] = 'A' === word[0]` ✅ match!
- **Without** this early return: we mark the cell as `'#'`, then try all 4 neighbors — **all are out of bounds**. No recursive call is ever made. We fall through to `return false`. ❌ **Wrong answer!**
- **With** `if (wordIndex === word.length - 1) return true`: we immediately return `true` after matching the last character, before even trying neighbors. ✅ **Correct!**

> **Can we avoid this check entirely?** Yes — by moving the bounds check **inside** the DFS function (like the brute force version does) instead of checking before the recursive call:
>
> ```js
> const dfs = (r, c, wordIndex) => {
>     if (wordIndex === word.length) return true;       // ① checked FIRST
>     if (r < 0 || r >= rows || c < 0 || c >= columns) return false; // ② then bounds
>     if (board[r][c] !== word[wordIndex]) return false; // ③ then mismatch
>
>     let temp = board[r][c];
>     board[r][c] = '#';
>
>     const dir = [[0, 1], [0, -1], [1, 0], [-1, 0]];
>     for (const [dr, dc] of dir) {
>         if (dfs(r + dr, c + dc, wordIndex + 1)) {
>             board[r][c] = temp;
>             return true;
>         }
>     }
>
>     board[r][c] = temp;
>     return false;
> };
> ```
>
> The key is **check order**: `wordIndex === word.length` is checked **before** bounds. So when you match the last character and recurse with `wordIndex = word.length`, that recursive call hits check ① and returns `true` — it never reaches the bounds check. The `word.length - 1` guard becomes unnecessary.
>
> **Trade-off:** This version makes a few extra function calls (it enters DFS and *then* rejects out-of-bounds cells, instead of never calling DFS at all). It's a tiny overhead but makes the code simpler and matches the brute force structure exactly.

---

```js
let temp = board[r][c];
board[r][c] = '#';
```
- Save the original letter, then **mark as visited.** Any future DFS call that reaches this cell will see `'#'` ≠ any letter → returns false. This prevents reusing the same cell.

---

```js
const dir = [[0, 1], [0, -1], [1, 0], [-1, 0]];
for (const [dr, dc] of dir) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nc >= 0 && nr < rows && nc < columns) {
        if (dfs(nr, nc, wordIndex + 1)) {
            board[r][c] = temp;
            return true;
        }
    }
}
```
- Loop through all 4 directions (right, left, down, up).
- Compute the neighbor coordinates `(nr, nc)` and check bounds **before** calling DFS.
- If any direction finds the word, **restore the cell** and return `true` immediately (early exit).

---

```js
board[r][c] = temp;
return false;
```
- **BACKTRACK:** If no direction found the word, restore the original letter so other paths can use this cell. Return `false`.

---

### Optimized Solution Dry Run — Example 1

```
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCCED"
m = 3, n = 4
```

**Main loop: (0,0) = 'A' = word[0] ✅ → Start DFS(0, 0, 0)**

---

**DFS(0, 0, index=0)**

```
index=0 ≠ 6. In bounds. board[0][0]='A' = word[0]='A' ✅
temp = 'A'
board[0][0] = '#'
```

Board state:
```
[#] [B] [C] [E]
[S] [F] [C] [S]
[A] [D] [E] [E]
```

Try UP(-1,0): out of bounds → false
Try DOWN(1,0):

---

**DFS(1, 0, index=1)**

```
index=1 ≠ 6. In bounds. board[1][0]='S' ≠ word[1]='B' ❌ → return false
```

Back at (0,0). Try LEFT(0,-1): out of bounds → false. Try RIGHT(0,1):

---

**DFS(0, 1, index=1)**

```
index=1 ≠ 6. In bounds. board[0][1]='B' = word[1]='B' ✅
temp = 'B'
board[0][1] = '#'
```

Board state:
```
[#] [#] [C] [E]
[S] [F] [C] [S]
[A] [D] [E] [E]
```

Try UP(-1,1): OOB → false
Try DOWN(1,1):

---

**DFS(1, 1, index=2)**

```
board[1][1]='F' ≠ word[2]='C' ❌ → return false
```

Try LEFT(0,0): board[0][0]='#' ≠ 'C' ❌ → false
Try RIGHT(0,2):

---

**DFS(0, 2, index=2)**

```
board[0][2]='C' = word[2]='C' ✅
temp = 'C'
board[0][2] = '#'
```

Board state:
```
[#] [#] [#] [E]
[S] [F] [C] [S]
[A] [D] [E] [E]
```

Try UP(-1,2): OOB → false
Try DOWN(1,2):

---

**DFS(1, 2, index=3)**

```
board[1][2]='C' = word[3]='C' ✅
temp = 'C'
board[1][2] = '#'
```

Board state:
```
[#] [#] [#] [E]
[S] [F] [#] [S]
[A] [D] [E] [E]
```

Try UP(0,2): '#' ≠ 'E' → false
Try DOWN(2,2):

---

**DFS(2, 2, index=4)**

```
board[2][2]='E' = word[4]='E' ✅
temp = 'E'
board[2][2] = '#'
```

Board state:
```
[#] [#] [#] [E]
[S] [F] [#] [S]
[A] [D] [#] [E]
```

Try UP(1,2): '#' → false
Try DOWN(3,2): OOB → false
Try LEFT(2,1):

---

**DFS(2, 1, index=5)**

```
board[2][1]='D' = word[5]='D' ✅
temp = 'D'
board[2][1] = '#'
```

Board state:
```
[#] [#] [#] [E]
[S] [F] [#] [S]
[A] [#] [#] [E]
```

index + 1 = 6. Try UP(1,1):

---

**DFS(1, 1, index=6)**

```
index=6 === word.length(6) → return TRUE! 🎉
```

**True propagates back:**
- DFS(2,1): found=true → restore board[2][1]='D' → return true
- DFS(2,2): found=true → restore board[2][2]='E' → return true
- DFS(1,2): found=true → restore board[1][2]='C' → return true
- DFS(0,2): found=true → restore board[0][2]='C' → return true
- DFS(0,1): found=true → restore board[0][1]='B' → return true
- DFS(0,0): found=true → restore board[0][0]='A' → return true
- Main loop: **return true** ✅

**Board is fully restored** to its original state after all the backtracking.

---

### Optimized Solution Dry Run — Example 2

```
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "SEE"
m = 3, n = 4
```

**Main loop scans for 'S':**
- (0,0)='A' ≠ 'S', (0,1)='B' ≠ 'S', (0,2)='C' ≠ 'S', (0,3)='E' ≠ 'S'
- (1,0)='S' = 'S' ✅ → DFS(1, 0, 0)

---

**DFS(1, 0, index=0):** S=S ✅, temp='S', board[1][0]='#'

Need 'E' (index=1). Neighbors:
- UP(0,0)='A' ≠ 'E' → false
- DOWN(2,0)='A' ≠ 'E' → false
- LEFT(1,-1): OOB → false
- RIGHT(1,1)='F' ≠ 'E' → false

All fail → restore board[1][0]='S' → return false

---

**Continue scanning:** (1,1)='F' ≠ 'S', (1,2)='C' ≠ 'S'
- (1,3)='S' = 'S' ✅ → DFS(1, 3, 0)

---

**DFS(1, 3, index=0):** S=S ✅, temp='S', board[1][3]='#'

```
[A] [B] [C] [E]
[S] [F] [C] [#]
[A] [D] [E] [E]
```

Need 'E' (index=1). Neighbors:
- UP(0,3)='E' = 'E' ✅ → DFS(0, 3, 1)

---

**DFS(0, 3, index=1):** E=E ✅, temp='E', board[0][3]='#'

```
[A] [B] [C] [#]
[S] [F] [C] [#]
[A] [D] [E] [E]
```

Need 'E' (index=2). Neighbors:
- UP(-1,3): OOB → false
- DOWN(1,3): '#' ≠ 'E' → false
- LEFT(0,2)='C' ≠ 'E' → false
- RIGHT(0,4): OOB → false

All fail → restore board[0][3]='E' → return false

Back at DFS(1,3): Try DOWN(2,3):

---

**DFS(2, 3, index=1):** E=E ✅, temp='E', board[2][3]='#'

```
[A] [B] [C] [E]
[S] [F] [C] [#]
[A] [D] [E] [#]
```

Need 'E' (index=2). Neighbors:
- UP(1,3): '#' → false
- DOWN(3,3): OOB → false
- LEFT(2,2)='E' = 'E' ✅ → DFS(2, 2, 2)

---

**DFS(2, 2, index=2):** E=E ✅, temp='E', board[2][2]='#'

index+1 = 3 = word.length → next call hits base case:

**DFS(any, any, index=3):** index=3 === word.length(3) → return TRUE! 🎉

True propagates back:
- DFS(2,2) → restore 'E' → true
- DFS(2,3) → restore 'E' → true
- DFS(1,3) → restore 'S' → true
- Main loop → **return true** ✅

**Path:** `(1,3)S → (2,3)E → (2,2)E` ✅

---

### Optimized Time and Space Complexity

**Time Complexity: O(m × n × 3^L)**

- We try `m × n` starting cells.
- From each cell, we explore at most **3** directions (not 4) at each level — because we can't go back to the cell we came from (it's marked `'#'`).
- DFS depth = `L` (word length). Branching factor = 3 at each level → 3^L paths.
- Total: **O(m × n × 3^L)**
- **How we arrived at this:** The first call has 4 choices, but every subsequent call has only 3 (the cell we came from is '#'). So the tree has 4 × 3^(L-1) nodes ≈ 3^L nodes. We build this from m×n starting points.

**Space Complexity: O(L)**

- No visited set! The only space is the recursion stack.
- The recursion goes at most `L` levels deep (one per character in the word).
- **How we arrived at this:** Each DFS call adds one frame to the call stack. Max depth = word length L. No extra data structures.

**Brute Force vs Optimized Comparison:**

| | Brute Force | Optimized |
|---|---|---|
| **Time** | O(m × n × 4^L) | O(m × n × 3^L) |
| **Space** | O(L) for Set + O(L) recursion = O(L) | O(L) recursion only |
| **Overhead** | String creation `"r,c"` + hashing per cell | Direct array access — O(1) per cell |
| **Board modified?** | No (uses separate Set) | Yes (temporarily, restored after) |

> The real performance difference is in the **constant factor**: the brute force creates strings and does hash operations for every cell visit, while the optimized solution just does `board[r][c] = '#'` which is a direct O(1) array write.

---

## 7. Iterative Solution (Using Explicit Stack)

### Why an iterative approach?

- Recursive DFS can cause **stack overflow** for very deep recursions.
- Some interviewers ask for iterative solutions.
- The idea: replace the call stack with our own **explicit stack** data structure.

### The Challenge with Iterative Backtracking

In the recursive version, backtracking happens automatically when a function returns — the board cell is restored. In the iterative version, we need to **manually handle** when to restore cells.

**Strategy:** Each stack entry stores `(r, c, index, directionIndex)`. We also maintain a `visited` set. When we've tried all 4 directions from a cell, we pop it and remove it from visited.

### Iterative Solution Code

```js
var exist = function (board, word) {
    // Get dimensions of the board
    const m = board.length;
    const n = board[0].length;

    // 4 possible movement directions: UP, DOWN, LEFT, RIGHT
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    // Try every cell as a starting point
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            // Only start if first letter matches
            if (board[r][c] !== word[0]) continue;

            // Stack stores: [row, col, wordIndex, directionIndex]
            // directionIndex tracks which direction to try next (0-3)
            const stack = [[r, c, 0, 0]];

            // Track visited cells in current path
            const visited = new Set();
            visited.add(`${r},${c}`);

            while (stack.length > 0) {
                const top = stack[stack.length - 1];
                const [cr, cc, index, dirIdx] = top;

                // All characters matched!
                if (index === word.length - 1) return true;

                // Try next direction
                let pushed = false;

                for (let d = dirIdx; d < 4; d++) {
                    // Update direction index so we don't retry this direction
                    top[3] = d + 1;

                    const nr = cr + directions[d][0];
                    const nc = cc + directions[d][1];

                    // Skip if out of bounds
                    if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;

                    // Skip if already visited in current path
                    if (visited.has(`${nr},${nc}`)) continue;

                    // Skip if letter doesn't match
                    if (board[nr][nc] !== word[index + 1]) continue;

                    // Valid move! Push to stack
                    stack.push([nr, nc, index + 1, 0]);
                    visited.add(`${nr},${nc}`);
                    pushed = true;
                    break; // Process this new cell first (DFS behavior)
                }

                // If no direction worked, BACKTRACK
                if (!pushed) {
                    const [pr, pc] = stack.pop();
                    visited.delete(`${pr},${pc}`);
                }
            }
        }
    }

    return false;
};
```

### Iterative Solution Code Explanation

```js
const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```
- Array of 4 direction offsets: UP, DOWN, LEFT, RIGHT.

---

```js
if (board[r][c] !== word[0]) continue;
```
- Skip cells that don't match the first letter.

---

```js
const stack = [[r, c, 0, 0]];
```
- Initialize the stack with the starting cell. Each entry is `[row, col, wordIndex, directionIndex]`. `directionIndex` tracks which of the 4 directions to try next.

---

```js
const visited = new Set();
visited.add(`${r},${c}`);
```
- Track which cells are in the current path. Start with the starting cell.

---

```js
const top = stack[stack.length - 1];
const [cr, cc, index, dirIdx] = top;
```
- Peek at the top of the stack (don't pop yet). Get current position and state.

---

```js
if (index === word.length - 1) return true;
```
- If the current cell matches the LAST letter (index = word.length - 1), we've found the complete word! Note: we check `word.length - 1` here (not `word.length`) because we already matched this character when we pushed it onto the stack.

---

```js
for (let d = dirIdx; d < 4; d++) {
```
- Try directions starting from `dirIdx`. This is key — when we backtrack to this cell, we resume from the **next untried direction** instead of retrying directions that already failed.

---

```js
top[3] = d + 1;
```
- Update the direction index on the stack entry. Next time we return to this cell, we'll start from the next direction.

---

```js
if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
if (visited.has(`${nr},${nc}`)) continue;
if (board[nr][nc] !== word[index + 1]) continue;
```
- Skip invalid neighbors: out of bounds, already in path, or wrong letter.

---

```js
stack.push([nr, nc, index + 1, 0]);
visited.add(`${nr},${nc}`);
pushed = true;
break;
```
- Found a valid neighbor! Push it onto the stack, mark it visited, and `break` out of the direction loop to process this new cell first (DFS goes deep before wide).

---

```js
if (!pushed) {
    const [pr, pc] = stack.pop();
    visited.delete(`${pr},${pc}`);
}
```
- **BACKTRACK:** If no direction worked, pop this cell off the stack and remove it from visited. The loop will then continue with the previous cell on the stack, trying its next untried direction.

---

### Iterative Solution Dry Run — Example 2

```
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "SEE"
m = 3, n = 4
```

**Main loop scans for 'S':**
- (0,0)='A' ≠ 'S' → skip
- ... (skipping non-'S' cells) ...
- (1,0)='S' = 'S' ✅ → Start iterative DFS

---

**Iteration 1: Starting from (1,0)**

```
stack = [[1, 0, 0, 0]]
visited = {"1,0"}
```

Peek top: `[1, 0, 0, 0]` → cr=1, cc=0, index=0, dirIdx=0
index=0 ≠ 2 (word.length-1). Need word[1]='E'.

Try directions starting from d=0:
- d=0 (UP): (0,0)='A' ≠ 'E' → skip. top[3]=1
- d=1 (DOWN): (2,0)='A' ≠ 'E' → skip. top[3]=2
- d=2 (LEFT): (1,-1) OOB → skip. top[3]=3
- d=3 (RIGHT): (1,1)='F' ≠ 'E' → skip. top[3]=4

pushed=false → **BACKTRACK**: pop [1,0,0,4], delete "1,0"

```
stack = []   ← empty, exit while loop
```

---

**Continue main loop... (1,3)='S' = 'S' ✅ → Start iterative DFS**

---

**Iteration 1:**

```
stack = [[1, 3, 0, 0]]
visited = {"1,3"}
```

Peek top: `[1, 3, 0, 0]`. index=0 ≠ 2. Need 'E'.

Try d=0 (UP): (0,3)='E' = 'E' ✅ → Push! top[3]=1

```
stack = [[1, 3, 0, 1], [0, 3, 1, 0]]
visited = {"1,3", "0,3"}
```

---

**Iteration 2:**

Peek top: `[0, 3, 1, 0]`. index=1 ≠ 2. Need word[2]='E'.

Try d=0 (UP): (-1,3) OOB → skip. top[3]=1
Try d=1 (DOWN): (1,3) visited → skip. top[3]=2
Try d=2 (LEFT): (0,2)='C' ≠ 'E' → skip. top[3]=3
Try d=3 (RIGHT): (0,4) OOB → skip. top[3]=4

pushed=false → **BACKTRACK**: pop [0,3,1,4], delete "0,3"

```
stack = [[1, 3, 0, 1]]
visited = {"1,3"}
```

---

**Iteration 3:**

Peek top: `[1, 3, 0, 1]`. index=0, dirIdx=1. Need 'E'.

Try d=1 (DOWN): (2,3)='E' = 'E' ✅ → Push! top[3]=2

```
stack = [[1, 3, 0, 2], [2, 3, 1, 0]]
visited = {"1,3", "2,3"}
```

---

**Iteration 4:**

Peek top: `[2, 3, 1, 0]`. index=1 ≠ 2. Need word[2]='E'.

Try d=0 (UP): (1,3) visited → skip. top[3]=1
Try d=1 (DOWN): (3,3) OOB → skip. top[3]=2
Try d=2 (LEFT): (2,2)='E' = 'E' ✅ → Push! top[3]=3

```
stack = [[1, 3, 0, 2], [2, 3, 1, 3], [2, 2, 2, 0]]
visited = {"1,3", "2,3", "2,2"}
```

---

**Iteration 5:**

Peek top: `[2, 2, 2, 0]`. index=2 === word.length-1 (2) → **return TRUE!** 🎉

**Path:** `(1,3)S → (2,3)E → (2,2)E` ✅

---

### Iterative Time and Space Complexity

**Time Complexity: O(m × n × 3^L)**
- Same as the recursive optimized approach. We explore the same search tree, just using an explicit stack instead of the call stack.
- **How we arrived at this:** The stack simulates exactly what the recursive calls do — same branching factor (3 after the first step), same depth (L).

**Space Complexity: O(L)**
- The stack holds at most `L` entries (one per character in the word).
- The visited set holds at most `L` entries.
- Total: **O(L)**
- **How we arrived at this:** Each stack entry represents one matched character. Max path length = word length L.

---

## 8. Summary

```
┌─────────────────────────────────────────────────────────┐
│             Word Search — Mental Model                  │
│                                                         │
│  1. Scan the grid for cells matching word[0]            │
│  2. From each match, DFS in 4 directions               │
│  3. At each step, check: in bounds? not visited?        │
│     letter matches?                                     │
│  4. Mark cell as visited → explore → UNMARK (backtrack) │
│  5. If all letters matched → return true                │
│  6. If all starting cells fail → return false           │
│                                                         │
│  Optimized: mark board[r][c]='#' (in-place, no Set)    │
│  Brute Force: use a visited Set (string overhead)       │
│                                                         │
│  Time: O(m × n × 3^L)    Space: O(L)                   │
│  where L = word length                                  │
└─────────────────────────────────────────────────────────┘
```

| Approach | Time | Space | Notes |
|---|---|---|---|
| Brute Force (Recursive + Set) | O(m × n × 4^L) | O(L) | String hashing overhead |
| Optimized (Recursive + In-place) | O(m × n × 3^L) | O(L) | Fastest, modifies board temporarily |
| Iterative (Stack) | O(m × n × 3^L) | O(L) | No stack overflow risk |
