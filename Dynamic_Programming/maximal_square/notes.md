### [Maximal Square: LeetCode 221](https://leetcode.com/problems/maximal-square/description/)

### Problem Statement

Given an `m x n` binary matrix filled with `'0'`s and `'1'`s, find the **largest square** containing only `'1'`s and return its **area**.

**Example 1:**
```
Input: matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]
Output: 4
```

**Example 2:**
```
Input: matrix = [
  ["0","1"],
  ["1","0"]
]
Output: 1
```

**Example 3:**
```
Input: matrix = [["0"]]
Output: 0
```

**Constraints:**
- `m == matrix.length`
- `n == matrix[i].length`
- `1 <= m, n <= 300`
- `matrix[i][j]` is `'0'` or `'1'`

---

## If This problem is a bit difficult to understand from the notes below, please refer the video explanation:

- https://www.youtube.com/watch?v=--x7q3PTT_c

## 🧠 Building Intuition — Forget Code, Think Like a Human First

Before jumping to code, let's understand the problem by **working through Example 1 manually**.

---

### What exactly are we looking for?

We have a grid of 0s and 1s. We need to find the **biggest square** where every cell is `1`. Then return its **area** (side × side).

Let's look at this grid:

```
  col→  0   1   2   3   4
row 0: [1] [0] [1] [0] [0]
row 1: [1] [0] [1] [1] [1]
row 2: [1] [1] [1] [1] [1]
row 3: [1] [0] [0] [1] [0]
```

**Can we find a 1×1 square of all 1s?** Yes! Tons of them. Any single `1` is a 1×1 square. Area = 1.

**Can we find a 2×2 square of all 1s?** Let's check some:
- Rows 1-2, Cols 2-3: `[1,1] / [1,1]` → ✅ YES! All 1s. Area = 4.
- Rows 1-2, Cols 3-4: `[1,1] / [1,1]` → ✅ YES! All 1s. Area = 4.
- Rows 2-3, Cols 2-3: `[1,1] / [0,1]` → ❌ NO! There's a 0.

**Can we find a 3×3 square of all 1s?** Let's check the most promising area (rows 1-3, cols 2-4):
```
[1, 1, 1]
[1, 1, 1]
[0, 1, 0]   ← has 0s!
```
❌ NO! Can't find any 3×3 square of all 1s.

So the **largest square** is 2×2, and the answer is area = **4**. ✅

---

### The Brute Force Idea (What a Human Would Do)

A human would do exactly what we did above:
1. Pick every possible **top-left corner** `(i, j)` where `matrix[i][j] = '1'`
2. Try to **expand** the square from size 1 to as large as possible
3. For each size, check if **every cell** in that square is `1`
4. Track the **maximum side length** found

Let's trace this thinking for Example 1 at position `(1, 2)`:

```
Start at (1,2) which is '1' → can form 1×1 ✅

Try 2×2: check rows 1-2, cols 2-3:
  matrix[1][2]=1, matrix[1][3]=1
  matrix[2][2]=1, matrix[2][3]=1
  All 1s → can form 2×2 ✅

Try 3×3: check rows 1-3, cols 2-4:
  matrix[1][2]=1, matrix[1][3]=1, matrix[1][4]=1
  matrix[2][2]=1, matrix[2][3]=1, matrix[2][4]=1
  matrix[3][2]=0 ← STOP! Found a 0.
  Can NOT form 3×3 ❌

Best square from (1,2) = 2×2, side = 2
```

This works, but it's slow because we're checking every cell inside every possible square.

---

### The DP Idea — Let's Discover the Formula Ourselves

Instead of giving you the formula and asking you to believe it, let's **discover it** by filling a table manually.

---

#### What are we going to do?

We'll create a new table called `dp` (same size as the matrix). For **each cell**, we'll ask ourselves:

> **"If I stand on THIS cell and look up-and-left, what's the biggest all-1s square I can see that includes me?"**

What does that mean? Look at this picture:

```
Say we're standing on cell (2,3). We look up and to the left:

     c0  c1  c2  c3
r0:   .   .   .   .
r1:   .   .  [1] [1]  ← these 4 cells form a 2×2 square
r2:   .   .  [1] [1]  ← and cell (2,3) is at the bottom-right corner of it
                  ↑
              WE ARE HERE
```

So for cell (2,3), the answer would be **2** (a 2×2 square).

Another example:
```
If the cell is '0', the answer is 0 (no square can include a 0).
If the cell is '1' but all neighbors are 0, the answer is 1 (just the cell itself = 1×1 square).
```

We'll store this answer (the **side length**) in `dp[i][j]`.

**What is "side length"?** It's simply **how many cells** one side of the square has:

```
1×1 square → side length = 1       2×2 square → side length = 2       3×3 square → side length = 3
┌───┐                               ┌───┬───┐                         ┌───┬───┬───┐
│ 1 │                               │ 1 │ 1 │                         │ 1 │ 1 │ 1 │
└───┘                               ├───┼───┤                         ├───┼───┼───┤
                                    │ 1 │ 1 │                         │ 1 │ 1 │ 1 │
                                    └───┴───┘                         ├───┼───┼───┤
                                                                      │ 1 │ 1 │ 1 │
                                                                      └───┴───┴───┘
dp[i][j] = 1                        dp[i][j] = 2                      dp[i][j] = 3
area = 1×1 = 1                      area = 2×2 = 4                    area = 3×3 = 9
```

So if dp[i][j] = 2, it means "standing at this cell, I can see a **2×2 square** of all 1s."

**Important**: `dp` is a NEW table we create — it is NOT the same as the matrix. The matrix only has 0s and 1s, but dp can have 0, 1, **2, 3, 4...** because it stores side lengths.

---

#### Let's fill the dp table by hand for a small example

Let's use this simple 4×4 matrix:

```
Matrix:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
r1: [ 1   1   1   1 ]
r2: [ 1   1   1   1 ]
r3: [ 0   1   1   1 ]
```

For each cell, we look at the matrix and ask: **"What's the biggest square of all 1s ending at this cell?"**

---

**Row 0 — First row (easy!)**

Cells in the first row can only be the bottom-right corner of a **1×1 square at most** (there's no row above them to form a bigger square).

```
(0,0): matrix = 1 → biggest square ending here = 1×1 → dp[0][0] = 1
(0,1): matrix = 1 → biggest square ending here = 1×1 → dp[0][1] = 1
(0,2): matrix = 1 → biggest square ending here = 1×1 → dp[0][2] = 1
(0,3): matrix = 0 → it's a 0, no square possible    → dp[0][3] = 0
```

```
dp so far:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
```

---

**Row 1 — Let's think carefully**

**(1,0)**: matrix = 1. It's in the **first column** (nothing to the left), so at most 1×1.
→ dp[1][0] = **1**

**(1,1)**: matrix = 1. Can a 2×2 square end here? Let's check by looking at the matrix:
```
A 2×2 square ending at (1,1) would be:
     c0  c1
r0: [ 1   1 ]     ← Are all 4 cells = 1?
r1: [ 1   1 ]     ← YES! All are 1! ✅
```
→ dp[1][1] = **2**

Can a 3×3 end here? No — (1,1) is only in row 1 and col 1, so a 3×3 would need rows -1 to 1, which is out of bounds.
→ Final: dp[1][1] = **2**

**(1,2)**: matrix = 1. Can a 2×2 end here?
```
     c1  c2
r0: [ 1   1 ]     ← All 1s? YES ✅
r1: [ 1   1 ]
```
→ Can a 3×3? No (would need row -1). → dp[1][2] = **2**

**(1,3)**: matrix = 1. Can a 2×2 end here?
```
     c2  c3
r0: [ 1   0 ]     ← matrix[0][3] = 0! ❌ FAIL!
r1: [ 1   1 ]
```
→ The 0 at (0,3) blocks the 2×2. → dp[1][3] = **1**

```
dp so far:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
r1: [ 1   2   2   1 ]
```

---

**Row 2 — Here it gets interesting!**

**(2,0)**: First column → dp[2][0] = **1**

**(2,1)**: matrix = 1. Can a 2×2 end here?
```
     c0  c1
r1: [ 1   1 ]     ← All 1s? YES ✅
r2: [ 1   1 ]
```
Can a 3×3 end here?
```
     c0  c1            Wait — we'd need col -1,
r0: [ 1   1 ]          which doesn't exist.
r1: [ 1   1 ]          A 3×3 needs 3 columns:
r2: [ 1   1 ]          cols -1, 0, 1. Col -1 is
                        out of bounds! ❌
```
→ dp[2][1] = **2**

**(2,2)**: matrix = 1. Can a 2×2 end here?
```
     c1  c2
r1: [ 1   1 ]     ← All 1s? YES ✅
r2: [ 1   1 ]
```
Can a **3×3** end here? This means rows 0-2, cols 0-2:
```
     c0  c1  c2
r0: [ 1   1   1 ]     ← All 1s?
r1: [ 1   1   1 ]     ← Check every cell...
r2: [ 1   1   1 ]     ← YES! ALL 9 cells are 1! ✅ 🎉
```
Can a 4×4? No — would need row -1. → dp[2][2] = **3** 🏆

**(2,3)**: matrix = 1. Can a 2×2 end here?
```
     c2  c3
r1: [ 1   1 ]     ← All 1s? YES ✅
r2: [ 1   1 ]
```
Can a 3×3 end here? Rows 0-2, cols 1-3:
```
     c1  c2  c3
r0: [ 1   1   0 ]     ← matrix[0][3] = 0! ❌ FAIL!
r1: [ 1   1   1 ]
r2: [ 1   1   1 ]
```
→ The 0 at (0,3) blocks the 3×3. → dp[2][3] = **2**

```
dp so far:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
r1: [ 1   2   2   1 ]
r2: [ 1   2   3   2 ]     ← dp[2][2] = 3! A 3×3 square!
```

---

**Row 3**

**(3,0)**: matrix = 0 → dp[3][0] = **0**

**(3,1)**: matrix = 1. Can a 2×2 end here?
```
     c0  c1
r2: [ 1   1 ]     ← All 1s? YES ✅
r3: [ 0   1 ]     ← Wait, matrix[3][0] = 0! ❌ FAIL!
```
→ dp[3][1] = **1**

**(3,2)**: matrix = 1. Can a 2×2 end here?
```
     c1  c2
r2: [ 1   1 ]     ← All 1s? YES ✅
r3: [ 1   1 ]
```
Can a 3×3? Rows 1-3, cols 0-2:
```
     c0  c1  c2
r1: [ 1   1   1 ]
r2: [ 1   1   1 ]     ← All 1s? YES ✅
r3: [ 0   1   1 ]     ← matrix[3][0] = 0! ❌ FAIL!
```
→ dp[3][2] = **2**

**(3,3)**: matrix = 1. Can a 2×2?
```
     c2  c3
r2: [ 1   1 ]     ← YES ✅
r3: [ 1   1 ]
```
Can a 3×3? Rows 1-3, cols 1-3:
```
     c1  c2  c3
r1: [ 1   1   1 ]
r2: [ 1   1   1 ]     ← All 1s? YES! ✅
r3: [ 1   1   1 ]
```
Can a 4×4? Rows 0-3, cols 0-3:
```
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]     ← matrix[0][3] = 0! ❌ FAIL!
r1: [ 1   1   1   1 ]
r2: [ 1   1   1   1 ]
r3: [ 0   1   1   1 ]
```
→ dp[3][3] = **3**

```
FINAL dp table:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
r1: [ 1   2   2   1 ]
r2: [ 1   2   3   2 ]
r3: [ 0   1   2   3 ]
```

Answer = max value² = 3² = **9** (there's a 3×3 all-1s square!)

---

#### 🔍 Now let's find the PATTERN!

We filled the dp table by manually checking squares in the matrix. That was slow. But look at the dp table — **is there a shortcut?**

Let's check if `dp[i][j]` has any relationship with its **three neighbors** (top, left, diagonal):

```
dp table:
     c0  c1  c2  c3
r0: [ 1   1   1   0 ]
r1: [ 1   2   2   1 ]
r2: [ 1   2   3   2 ]
r3: [ 0   1   2   3 ]
```

| Cell | dp value | Top (↑) | Left (←) | Diagonal (↖) | min(↑,←,↖) + 1 | Match? |
|------|----------|---------|-----------|---------------|-----------------|--------|
| (1,1) | **2** | dp[0][1]=1 | dp[1][0]=1 | dp[0][0]=1 | min(1,1,1)+1 = **2** | ✅ YES! |
| (1,2) | **2** | dp[0][2]=1 | dp[1][1]=2 | dp[0][1]=1 | min(1,2,1)+1 = **2** | ✅ YES! |
| (1,3) | **1** | dp[0][3]=0 | dp[1][2]=2 | dp[0][2]=1 | min(0,2,1)+1 = **1** | ✅ YES! |
| (2,1) | **2** | dp[1][1]=2 | dp[2][0]=1 | dp[1][0]=1 | min(2,1,1)+1 = **2** | ✅ YES! |
| (2,2) | **3** | dp[1][2]=2 | dp[2][1]=2 | dp[1][1]=2 | min(2,2,2)+1 = **3** | ✅ YES! |
| (2,3) | **2** | dp[1][3]=1 | dp[2][2]=3 | dp[1][2]=2 | min(1,3,2)+1 = **2** | ✅ YES! |
| (3,1) | **1** | dp[2][1]=2 | dp[3][0]=0 | dp[2][0]=1 | min(2,0,1)+1 = **1** | ✅ YES! |
| (3,2) | **2** | dp[2][2]=3 | dp[3][1]=1 | dp[2][1]=2 | min(3,1,2)+1 = **2** | ✅ YES! |
| (3,3) | **3** | dp[2][3]=2 | dp[3][2]=2 | dp[2][2]=3 | min(2,2,3)+1 = **3** | ✅ YES! |

**EVERY SINGLE CELL matches the formula `min(top, left, diagonal) + 1`!** 🎉

This is NOT a coincidence. This is the formula:

> **`dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1`** (when matrix[i][j] = '1')

---

#### But WHY does this formula work? — The Building Blocks Explanation

Now that we've SEEN the pattern, let's understand WHY it works. Think of it like building with blocks.

**Imagine you want to build a 3×3 square of blocks at position (2,2).**

Your square looks like this:
```
     c0  c1  c2
r0: [ ]  [ ]  [ ]
r1: [ ]  [ ]  [ ]
r2: [ ]  [ ]  [YOU]  ← you're placing the last block here
```

Before you can place your block and call it a "3×3 square", you need to make sure the other 8 blocks are already there. But you don't want to check all 8 — that's slow!

Instead, you ask **3 friends** who already did their work:

**Friend 1 — the cell ABOVE you (1,2):** "Hey, what's the biggest square YOU completed?"
```
     c0  c1  c2
r0: [ ]  [ ]  [ ]     Friend 1 says: "I built a 2×2!"
r1: [ ]  [ ]  [F1]    That means these 4 cells ← are ALL filled ✅
```

**Friend 2 — the cell to your LEFT (2,1):** "Hey, what's the biggest square YOU completed?"
```
     c0  c1
r1: [ ]  [ ]           Friend 2 says: "I built a 2×2!"
r2: [ ]  [F2]          That means these 4 cells ← are ALL filled ✅
```

**Friend 3 — the cell DIAGONALLY above-left (1,1):** "Hey, what's the biggest square YOU completed?"
```
     c0  c1
r0: [ ]  [ ]           Friend 3 says: "I built a 2×2!"
r1: [ ]  [F3]          That means these 4 cells ← are ALL filled ✅
```

**Together**, your 3 friends' squares cover ALL 8 cells around you:
```
     c0     c1     c2
r0: [F3]   [F3]   [F1]     ← Friend 3 covers (0,0)(0,1), Friend 1 covers (0,2)
          +[F1]             
r1: [F2]   [ALL]  [F1]     ← (1,1) is covered by ALL 3 friends
    [F3]                    
r2: [F2]   [F2]   [YOU]    ← Friends cover (2,0)(2,1), YOU are the last piece
```

All 8 surrounding cells are verified! You add yourself (+1), and the 3×3 is complete!

**dp[2][2] = min(2, 2, 2) + 1 = 3** ✅

---

#### What if one friend built a SMALLER square?

Now imagine Friend 2 (left) says: "I only built a 1×1" (dp = 1)

```
Friend 2 (left) only guarantees 1 cell:
     c0  c1
r2: [ ?] [F2]    ← Only (2,1) is guaranteed. (2,0) is UNKNOWN!
```

Now your picture has a HOLE:
```
     c0     c1     c2
r0: [F3]   [F3]   [F1]     ← Friends 1 and 3 cover the top ✅
r1: [???]  [ALL]  [F1]     ← (1,0) NOT guaranteed by Friend 2!
r2: [???]  [F2]   [YOU]    ← (2,0) NOT guaranteed either!
```

You **cannot** build a 3×3 because cells (1,0) and (2,0) might be 0!

But you CAN build a **2×2**:
```
     c1     c2
r1: [✅]   [✅]
r2: [✅]   [YOU]    ← this 2×2 is safe! All covered.
```

**dp[2][2] = min(2, 1, 2) + 1 = 1 + 1 = 2** (limited by the weakest friend!)

> **The formula in one sentence**: Your square can only be as big as what your **weakest** neighbor built, **plus 1** for yourself.

---

## Brute Force Solution (Recursive without Memoization)

### Algorithm

This is the recursive version of the formula we discovered above — but **without caching** (no dp table). For every cell, we recursively ask the 3 neighbors and recompute everything from scratch.

1. For each cell `(i, j)`, call `solve(i, j)` which returns the side length of the largest all-1s square ending at `(i, j)`.
2. `solve(i, j)`:
   - If out of bounds (`i < 0` or `j < 0`) → return 0
   - If `matrix[i][j] = '0'` → return 0
   - Otherwise → return `min(solve(i-1, j), solve(i, j-1), solve(i-1, j-1)) + 1`
3. Call `solve(i, j)` for every cell, track the max, return max².

### Full Code

```js
const maximalSquare = (matrix) => {
    const rows = matrix.length;             // number of rows
    const cols = matrix[0].length;          // number of columns
    let maxSide = 0;                        // tracks the largest square side found

    function solve(i, j) {
        if (i < 0 || j < 0) return 0;              // out of bounds → no square
        if (matrix[i][j] === '0') return 0;         // current cell is '0' → no square

        const top = solve(i - 1, j);                // ask: biggest square ending above me?
        const left = solve(i, j - 1);               // ask: biggest square ending left of me?
        const diag = solve(i - 1, j - 1);           // ask: biggest square ending diagonally?

        return Math.min(top, left, diag) + 1;       // weakest neighbor + 1 for myself
    }

    for (let i = 0; i < rows; i++) {                // check every cell
        for (let j = 0; j < cols; j++) {
            maxSide = Math.max(maxSide, solve(i, j)); // track the max side found
        }
    }

    return maxSide * maxSide;               // return the area (side × side)
};
```

### Line by Line Explanation

```js
const rows = matrix.length;
const cols = matrix[0].length;
```
- Get the dimensions of the matrix.

```js
let maxSide = 0;
```
- Tracks the side length of the largest all-1s square found. Starts at 0.

```js
function solve(i, j) {
```
- Recursive function. Returns: "what's the biggest all-1s square ending at cell (i, j)?"

```js
if (i < 0 || j < 0) return 0;
```
- **Base case 1**: Out of bounds (went above row 0 or left of col 0). No square possible → return 0.

```js
if (matrix[i][j] === '0') return 0;
```
- **Base case 2**: The cell itself is '0'. No square can end on a '0' → return 0.

```js
const top = solve(i - 1, j);
const left = solve(i, j - 1);
const diag = solve(i - 1, j - 1);
```
- Ask 3 neighbors recursively. Each neighbor returns the size of the biggest square ending at their position.
  - `top` = cell directly above
  - `left` = cell directly to the left
  - `diag` = cell at the top-left diagonal

```js
return Math.min(top, left, diag) + 1;
```
- Our square is limited by the **weakest** neighbor (the min). We add **+1** to include ourselves (the current cell extends the square by one row and one column).

```js
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        maxSide = Math.max(maxSide, solve(i, j));
    }
}
```
- Call `solve` for every cell and track the maximum.

```js
return maxSide * maxSide;
```
- Return area = side × side.

---

### Why This is "Brute Force"

This code uses the **same formula** as the DP solution (`min(top, left, diag) + 1`), but it has **no caching**. That means:

- `solve(0, 0)` gets called from `solve(1, 0)`, from `solve(0, 1)`, from `solve(1, 1)`, from `solve(2, 0)`, ... — **many times!**
- Each time, it recomputes the same answer from scratch.
- This repeated work makes it **exponentially slow**.

> The top-down DP solution fixes this by simply adding a `dp[i][j]` array to **cache** the results. That's the ONLY difference!

---

### Brute Force Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O(3^(m×n)) | Each cell makes 3 recursive calls. Without caching, same cells are recomputed many times → exponential. |
| **Space** | O(m + n) | Recursion stack depth. The deepest path goes from (m-1, n-1) to (0, 0). |

> **Why O(m + n) and not O(m × n)?**
> Space complexity is about the **maximum recursion stack depth** at any point in time, not the total number of calls. Each recursive call decreases `i`, `j`, or both. Starting from any cell `(i, j)`, the deepest path to the base case (out of bounds) takes at most `i + j` steps. The worst case is `(m-1) + (n-1) = m + n - 2` → **O(m + n)**. The recursion tree *branches* 3 ways (which is why **time** is exponential), but the stack only holds **one path** at a time — and that single path can never be longer than `m + n`.

---

### Dry Run — Brute Force

#### Example 1: `matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]` → Expected: **4**

```
Matrix (4×5):
     c0  c1  c2  c3  c4
r0: [ 1   0   1   0   0 ]
r1: [ 1   0   1   1   1 ]
r2: [ 1   1   1   1   1 ]
r3: [ 1   0   0   1   0 ]
```

**Initial**: rows=4, cols=5, maxSide=0

The outer loop calls `solve(i, j)` for each cell. Let's trace key calls:

---

**solve(0, 0)**: matrix[0][0] = '1'
- top = solve(-1, 0) → out of bounds → **0**
- left = solve(0, -1) → out of bounds → **0**
- diag = solve(-1, -1) → out of bounds → **0**
- return min(0, 0, 0) + 1 = **1**
- maxSide = max(0, 1) = **1**

**solve(0, 1)**: matrix[0][1] = '0' → return **0**, maxSide = **1**

**solve(0, 2)**: matrix[0][2] = '1'
- top = solve(-1, 2) → **0**
- left = solve(0, 1) → matrix[0][1]='0' → **0**
- diag = solve(-1, 1) → **0**
- return min(0, 0, 0) + 1 = **1**, maxSide = **1**

**solve(0, 3)**: matrix[0][3] = '0' → return **0**
**solve(0, 4)**: matrix[0][4] = '0' → return **0**

---

**solve(1, 0)**: matrix[1][0] = '1'
- top = solve(0, 0) → **1** (recomputed! same work as before)
- left = solve(1, -1) → **0**
- diag = solve(0, -1) → **0**
- return min(1, 0, 0) + 1 = **1**, maxSide = **1**

**solve(1, 1)**: matrix[1][1] = '0' → return **0**

**solve(1, 2)**: matrix[1][2] = '1'
- top = solve(0, 2) → **1** (recomputed again!)
- left = solve(1, 1) → **0**
- diag = solve(0, 1) → **0**
- return min(1, 0, 0) + 1 = **1**, maxSide = **1**

**solve(1, 3)**: matrix[1][3] = '1'
- top = solve(0, 3) → **0**
- left = solve(1, 2) → **1** (recomputed again! This calls solve(0,2), solve(1,1), solve(0,1) all over)
- diag = solve(0, 2) → **1**
- return min(0, 1, 1) + 1 = **1** (top=0 caps us), maxSide = **1**

**solve(1, 4)**: matrix[1][4] = '1'
- top = solve(0, 4) → **0**
- left = solve(1, 3) → **1** (recomputed!)
- diag = solve(0, 3) → **0**
- return min(0, 1, 0) + 1 = **1**, maxSide = **1**

---

**solve(2, 3)**: matrix[2][3] = '1' ⭐ (This will find the big square!)
- top = solve(1, 3) → **1**
- left = solve(2, 2) → we need to compute this:
  - solve(2, 2): top=solve(1,2)=**1**, left=solve(2,1)=**1**, diag=solve(1,1)=**0**
  - solve(2, 2) = min(1, 1, 0) + 1 = **1**
- diag = solve(1, 2) → **1**
- return min(1, 1, 1) + 1 = **2** 🏆
- maxSide = max(1, 2) = **2**

> Notice: solve(1, 2), solve(1, 3), solve(0, 2) etc. get called **multiple times** — each time doing the full recursion again. That's why this is slow!

**solve(2, 4)**: matrix[2][4] = '1'
- top = solve(1, 4) → **1**
- left = solve(2, 3) → **2** (recomputed!)
- diag = solve(1, 3) → **1**
- return min(1, 2, 1) + 1 = **2**, maxSide = **2**

---

**solve(3, 3)**: matrix[3][3] = '1'
- top = solve(2, 3) → **2** (recomputed again!)
- left = solve(3, 2) → matrix[3][2]='0' → **0**
- diag = solve(2, 2) → **1** (recomputed!)
- return min(2, 0, 1) + 1 = **1** (left=0 caps us)
- maxSide stays **2**

Other cells in row 3: (3,0) returns 1, (3,1) returns 0, (3,2) returns 0, (3,4) returns 0.

---

**Final**: maxSide = 2, return 2 × 2 = **4** ✅

---

#### Example 2: `matrix = [["0","1"],["1","0"]]` → Expected: **1**

```
Matrix (2×2):
r0: [ 0  1 ]
r1: [ 1  0 ]
```

**i=0, j=0**: '0' → Skip
**i=0, j=1**: '1' → side=1. Try nextSide=2: bounds? (0+1 < 2 ✅, 1+1=2 ≥ 2 ❌). Out of bounds → side=1, maxSide=**1**
**i=1, j=0**: '1' → side=1. Try nextSide=2: bounds? (1+1=2 ≥ 2 ❌). Out of bounds → side=1, maxSide=**1**
**i=1, j=1**: '0' → Skip

**Final**: maxSide = 1, return 1 × 1 = **1** ✅

---

#### Example 3: `matrix = [["0"]]` → Expected: **0**

**i=0, j=0**: '0' → Skip

**Final**: maxSide = 0, return 0 × 0 = **0** ✅

---

---

## How does this relate to the Brute Force?

The brute force above uses the **exact same formula** (`min(top, left, diag) + 1`) but **without caching**. The ONLY change we make is:

1. Create a `dp[i][j]` array filled with `-1` (meaning "not computed yet")
2. Before computing, check if `dp[i][j] !== -1` → if so, return the cached answer
3. After computing, store the result in `dp[i][j]`

That's it! Same formula, same recursion — just with caching to avoid repeated work.

---

## Optimized Solution 1: Top-Down DP (Memoization)

### Algorithm

This uses the DP insight we built in the intuition section:
1. For each cell `(i, j)`, define `solve(i, j)` = side length of the largest square with its bottom-right corner at `(i, j)`.
2. If `matrix[i][j] = '0'`, return 0 (no square possible).
3. If `i < 0` or `j < 0`, return 0 (out of bounds).
4. Otherwise: `solve(i, j) = min(solve(i-1, j), solve(i, j-1), solve(i-1, j-1)) + 1`
5. Use a **2D dp array** to cache results and avoid re-computation.
6. Call `solve(i, j)` for every cell, track the max, return max².

### Full Code

```js
const maximalSquare = (matrix) => {
    const rows = matrix.length;                         // number of rows
    const cols = matrix[0].length;                      // number of columns
    let maxSide = 0;                                    // tracks the largest square side found
    // Create a 2D dp array same size as matrix, filled with -1 (meaning "not computed yet")
    const dp = Array.from({length: rows}, () => new Array(cols).fill(-1));

    function solve(i, j) {
        if (i < 0 || j < 0) return 0;                  // out of bounds → no square possible

        if (dp[i][j] !== -1) return dp[i][j];          // if already computed, return cached result

        if (matrix[i][j] === '0') {                     // current cell is '0'
            dp[i][j] = 0;                               // can't form any square here
            return 0;
        }

        // Current cell is '1' → check three neighbors
        const top = solve(i - 1, j);                    // largest square ending at cell above
        const left = solve(i, j - 1);                   // largest square ending at cell to the left
        const diag = solve(i - 1, j - 1);               // largest square ending at diagonal cell

        dp[i][j] = Math.min(top, left, diag) + 1;       // limited by weakest neighbor, +1 for current cell
        return dp[i][j];
    }

    for (let i = 0; i < rows; i++) {                    // iterate over every cell
        for (let j = 0; j < cols; j++) {
            maxSide = Math.max(maxSide, solve(i, j));   // compute dp for each cell, track max
        }
    }

    return maxSide * maxSide;                           // return area (side × side)
};
```

---

### Line by Line Explanation

```js
const rows = matrix.length;
const cols = matrix[0].length;
```
- Get matrix dimensions.

```js
let maxSide = 0;
```
- Tracks the maximum side length found so far. Starts at 0.

```js
const dp = Array.from({length: rows}, () => new Array(cols).fill(-1));
```
- **Memoization cache**. A 2D array same size as the matrix, filled with `-1` (meaning "not computed yet"). We use a 2D array instead of a string-key object (`dp = {}` with `dp["2,3"]`) because:
  - It's **simpler** — just `dp[i][j]` instead of creating string keys
  - It's **faster** — direct array index access vs. string creation + hashmap lookup

```js
function solve(i, j) {
```
- Recursive function. Returns the side length of the largest all-1s square whose bottom-right corner is at `(i, j)`.

```js
if (i < 0 || j < 0) return 0;
```
- **Base case 1**: If we go out of the matrix (negative row or column), there's no square → return 0. This handles the first row and first column elegantly — when `i=0`, `solve(i-1, j)` calls `solve(-1, j)` which returns 0.

```js
if (dp[i][j] !== -1) return dp[i][j];
```
- **Memo check**: If `dp[i][j]` is not `-1`, we've already computed the answer for this cell — just return it. This is what makes it O(m × n) instead of exponential.

```js
if (matrix[i][j] === '0') {
    dp[i][j] = 0;
    return 0;
}
```
- **Base case 2**: If the current cell is `'0'`, no square can end here. Store 0 in `dp[i][j]` and return 0.

```js
const top = solve(i - 1, j);
const left = solve(i, j - 1);
const diag = solve(i - 1, j - 1);
```
- Ask three neighbors: "What's the largest square **you** can support?"
  - `top`: cell directly above
  - `left`: cell directly to the left
  - `diag`: cell at the top-left diagonal

```js
dp[i][j] = Math.min(top, left, diag) + 1;
return dp[i][j];
```
- The current cell's square size = min of all three neighbors + 1. **Why min?** Because the square is only as large as its weakest supporting neighbor. The `+1` includes the current cell.
- Store the result in `dp[i][j]` and return it.

```js
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        maxSide = Math.max(maxSide, solve(i, j));
    }
}
```
- Call `solve` for every cell and track the maximum side length found.

```js
return maxSide * maxSide;
```
- Return area = side².

---

### Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O(m × n) | Each cell is computed exactly once (memoized). Each computation does O(1) work (3 lookups + min). |
| **Space** | O(m × n) | The `dp` cache stores one entry per cell. Plus recursion stack depth up to O(m × n) in worst case. |

---

### Dry Run — Top-Down DP

#### Example 1: `matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]` → Expected: **4**

```
Matrix (4×5):
     c0  c1  c2  c3  c4
r0: [ 1   0   1   0   0 ]
r1: [ 1   0   1   1   1 ]
r2: [ 1   1   1   1   1 ]
r3: [ 1   0   0   1   0 ]
```

**Initial**: maxSide = 0, dp = {}

The outer loop calls `solve(i, j)` for each cell. Let's trace each call:

---

**solve(0, 0)** → matrix[0][0] = '1'
- top = solve(-1, 0) → i < 0 → returns **0**
- left = solve(0, -1) → j < 0 → returns **0**
- diag = solve(-1, -1) → i < 0 → returns **0**
- dp[0][0] = min(0, 0, 0) + 1 = **1**
- maxSide = max(0, 1) = **1**

**solve(0, 1)** → matrix[0][1] = '0'
- dp[0][1] = **0**
- maxSide = **1**

**solve(0, 2)** → matrix[0][2] = '1'
- top = solve(-1, 2) → **0**
- left = solve(0, 1) → already cached! dp[0][1] = **0**
- diag = solve(-1, 1) → **0**
- dp[0][2] = min(0, 0, 0) + 1 = **1**
- maxSide = **1**

**solve(0, 3)** → matrix[0][3] = '0' → dp[0][3] = **0**, maxSide = **1**

**solve(0, 4)** → matrix[0][4] = '0' → dp[0][4] = **0**, maxSide = **1**

```
After row 0:
dp table so far:
[1, 0, 1, 0, 0]
maxSide = 1
```

---

**solve(1, 0)** → matrix[1][0] = '1'
- top = solve(0, 0) → cached! **1**
- left = solve(1, -1) → j < 0 → **0**
- diag = solve(0, -1) → j < 0 → **0**
- dp[1][0] = min(1, 0, 0) + 1 = **1** (left and diag are 0, so capped at 1)
- maxSide = **1**

**solve(1, 1)** → matrix[1][1] = '0' → dp[1][1] = **0**, maxSide = **1**

**solve(1, 2)** → matrix[1][2] = '1'
- top = solve(0, 2) → cached! **1**
- left = solve(1, 1) → cached! **0**
- diag = solve(0, 1) → cached! **0**
- dp[1][2] = min(1, 0, 0) + 1 = **1** (left and diag are 0, caps us at 1)
- maxSide = **1**

**solve(1, 3)** → matrix[1][3] = '1'
- top = solve(0, 3) → cached! **0**
- left = solve(1, 2) → cached! **1**
- diag = solve(0, 2) → cached! **1**
- dp[1][3] = min(0, 1, 1) + 1 = **1** (top is 0, caps us at 1)
- maxSide = **1**

**solve(1, 4)** → matrix[1][4] = '1'
- top = solve(0, 4) → cached! **0**
- left = solve(1, 3) → cached! **1**
- diag = solve(0, 3) → cached! **0**
- dp[1][4] = min(0, 1, 0) + 1 = **1**
- maxSide = **1**

```
After row 1:
dp table so far:
[1, 0, 1, 0, 0]
[1, 0, 1, 1, 1]
maxSide = 1
```

---

**solve(2, 0)** → matrix[2][0] = '1'
- top = solve(1, 0) → cached! **1**
- left = solve(2, -1) → j < 0 → **0**
- diag = solve(1, -1) → j < 0 → **0**
- dp[2][0] = min(1, 0, 0) + 1 = **1**
- maxSide = **1**

**solve(2, 1)** → matrix[2][1] = '1'
- top = solve(1, 1) → cached! **0**
- left = solve(2, 0) → cached! **1**
- diag = solve(1, 0) → cached! **1**
- dp[2][1] = min(0, 1, 1) + 1 = **1** (top is 0, caps us)
- maxSide = **1**

**solve(2, 2)** → matrix[2][2] = '1'
- top = solve(1, 2) → cached! **1**
- left = solve(2, 1) → cached! **1**
- diag = solve(1, 1) → cached! **0**
- dp[2][2] = min(1, 1, 0) + 1 = **1** (diag is 0, caps us)
- maxSide = **1**

**solve(2, 3)** → matrix[2][3] = '1' ⭐
- top = solve(1, 3) → cached! **1**
- left = solve(2, 2) → cached! **1**
- diag = solve(1, 2) → cached! **1**
- dp[2][3] = min(1, 1, 1) + 1 = **2** 🏆
- maxSide = max(1, 2) = **2** 🏆

> All three neighbors have value 1, so we can form a 2×2 square with bottom-right at (2,3)!

**solve(2, 4)** → matrix[2][4] = '1'
- top = solve(1, 4) → cached! **1**
- left = solve(2, 3) → cached! **2**
- diag = solve(1, 3) → cached! **1**
- dp[2][4] = min(1, 2, 1) + 1 = **2**
- maxSide = **2**

```
After row 2:
dp table so far:
[1, 0, 1, 0, 0]
[1, 0, 1, 1, 1]
[1, 1, 1, 2, 2]   ← two 2×2 squares found!
maxSide = 2
```

---

**solve(3, 0)** → matrix[3][0] = '1'
- top = solve(2, 0) → cached! **1**
- left = solve(3, -1) → **0**
- diag = solve(2, -1) → **0**
- dp[3][0] = min(1, 0, 0) + 1 = **1**
- maxSide = **2**

**solve(3, 1)** → matrix[3][1] = '0' → dp[3][1] = **0**, maxSide = **2**

**solve(3, 2)** → matrix[3][2] = '0' → dp[3][2] = **0**, maxSide = **2**

**solve(3, 3)** → matrix[3][3] = '1'
- top = solve(2, 3) → cached! **2**
- left = solve(3, 2) → cached! **0**
- diag = solve(2, 2) → cached! **1**
- dp[3][3] = min(2, 0, 1) + 1 = **1** (left is 0, caps us — the '0' at (3,2) kills any expansion)
- maxSide = **2**

**solve(3, 4)** → matrix[3][4] = '0' → dp[3][4] = **0**, maxSide = **2**

```
Final dp table:
[1, 0, 1, 0, 0]
[1, 0, 1, 1, 1]
[1, 1, 1, 2, 2]
[1, 0, 0, 1, 0]
```

**Final**: maxSide = 2, return 2 × 2 = **4** ✅

---

#### Example 2: `matrix = [["0","1"],["1","0"]]` → Expected: **1**

```
Matrix (2×2):
r0: [ 0  1 ]
r1: [ 1  0 ]
```

**solve(0, 0)** → '0' → dp[0][0] = **0**, maxSide = 0
**solve(0, 1)** → '1' → top=solve(-1,1)=0, left=solve(0,0)=0, diag=solve(-1,0)=0 → dp[0][1] = min(0,0,0)+1 = **1**, maxSide = **1**
**solve(1, 0)** → '1' → top=solve(0,0)=0, left=solve(1,-1)=0, diag=solve(0,-1)=0 → dp[1][0] = min(0,0,0)+1 = **1**, maxSide = **1**
**solve(1, 1)** → '0' → dp[1][1] = **0**, maxSide = **1**

```
dp table:
[0, 1]
[1, 0]
```

**Final**: maxSide = 1, return 1 × 1 = **1** ✅

> No 2×2 square is possible because the 1s are on the diagonal, not forming a filled square.

---

#### Example 3: `matrix = [["0"]]` → Expected: **0**

**solve(0, 0)** → '0' → dp[0][0] = **0**, maxSide = 0

**Final**: maxSide = 0, return 0 × 0 = **0** ✅

---

---

## Optimized Solution 2: Bottom-Up DP (Tabulation)

### How Bottom-Up Relates to Top-Down

In the top-down approach, we used recursion with memoization. Bottom-up does the **exact same thing** but fills the dp table iteratively using a loop — no recursion, no call stack.

| Top-Down (Memoized) | Bottom-Up (Tabulation) |
|---|---|
| Starts from `solve(i, j)` and recurses to neighbors | Starts from `dp[0][0]` and fills forward |
| Uses recursion (function calls itself) | Uses nested `for` loops |
| Needs memoization to avoid recomputation | Naturally fills table in order |
| Has recursion stack overhead | No recursion overhead |
| Same time complexity: O(m × n) | Same time complexity: O(m × n) |

---

### Full Code

```js
const maximalSquare = (matrix) => {
    const rows = matrix.length;                             // number of rows
    const cols = matrix[0].length;                          // number of columns
    const dp = Array.from({length: rows}, () => new Array(cols).fill(0)); // dp table initialized to 0
    let maxSide = 0;                                        // tracks the largest square side

    for (let i = 0; i < rows; i++) {                        // iterate row by row
        for (let j = 0; j < cols; j++) {                    // iterate column by column
            if (matrix[i][j] === '1') {                     // only process '1' cells
                if (i === 0 || j === 0) {                   // first row or first column
                    dp[i][j] = 1;                           // at most a 1×1 square
                } else {
                    dp[i][j] = Math.min(                    // take the minimum of three neighbors
                        dp[i - 1][j],                       // top
                        dp[i][j - 1],                       // left
                        dp[i - 1][j - 1]                    // top-left diagonal
                    ) + 1;                                  // +1 for the current cell
                }
                maxSide = Math.max(maxSide, dp[i][j]);      // update the global max
            }
            // if matrix[i][j] === '0', dp[i][j] stays 0 (from initialization)
        }
    }

    return maxSide * maxSide;                               // return area
};
```

---

### Line by Line Explanation

```js
const rows = matrix.length;
const cols = matrix[0].length;
```
- Get matrix dimensions.

```js
const dp = Array.from({length: rows}, () => new Array(cols).fill(0));
```
- Create a 2D `dp` table of the same size as the matrix, filled with **0**. `dp[i][j]` will store the side length of the largest square with bottom-right corner at `(i, j)`.

```js
let maxSide = 0;
```
- Tracks the maximum side length found. Will be squared at the end for the area.

```js
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
```
- Visit every cell, row by row, left to right. This order ensures that when we compute `dp[i][j]`, the values `dp[i-1][j]`, `dp[i][j-1]`, and `dp[i-1][j-1]` are already computed.

```js
if (matrix[i][j] === '1') {
```
- Only process cells that are `'1'`. If it's `'0'`, `dp[i][j]` stays 0.

```js
if (i === 0 || j === 0) {
    dp[i][j] = 1;
```
- **First row or first column**: Can't look at top, left, or diagonal (they'd be out of bounds). Any `'1'` in the first row/column can at most be a 1×1 square.

```js
} else {
    dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) + 1;
}
```
- **The DP transition!** Exact same formula as the top-down approach. The square at `(i, j)` is limited by the smallest of its three neighbors, plus 1 for the current cell.

```js
maxSide = Math.max(maxSide, dp[i][j]);
```
- Update the global max after each cell.

```js
return maxSide * maxSide;
```
- Return area = side².

---

### Mapping Top-Down → Bottom-Up

| Top-Down | Bottom-Up | What it does |
|---|---|---|
| `solve(i, j)` returns result | `dp[i][j]` stores result | answer for cell (i, j) |
| `if (i < 0 \|\| j < 0) return 0` | `if (i === 0 \|\| j === 0) dp[i][j] = 1` | handle boundaries |
| `if (matrix[i][j] === '0') return 0` | `if (matrix[i][j] === '1')` (skip otherwise) | skip 0-cells |
| `solve(i-1, j)` | `dp[i-1][j]` | look up top neighbor |
| `solve(i, j-1)` | `dp[i][j-1]` | look up left neighbor |
| `solve(i-1, j-1)` | `dp[i-1][j-1]` | look up diagonal neighbor |
| `min(top, left, diag) + 1` | `min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1` | DP formula (identical!) |
| `dp[key] = result` (memoization) | Array fills naturally in order | caching mechanism |

> **Same algorithm, different style.** Bottom-up replaces recursion with loops and replaces the memo object with a 2D array.

---

### Bottom-Up Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O(m × n) | Two nested loops visiting each cell once. Each cell does O(1) work. |
| **Space** | O(m × n) | The `dp` table is the same size as the matrix. |

---

### Dry Run — Bottom-Up DP

#### Example 1: `matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]` → Expected: **4**

```
Matrix (4×5):
     c0  c1  c2  c3  c4
r0: [ 1   0   1   0   0 ]
r1: [ 1   0   1   1   1 ]
r2: [ 1   1   1   1   1 ]
r3: [ 1   0   0   1   0 ]
```

**Initial**: maxSide = 0, dp table = all 0s

```
dp = [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
```

---

**Row 0** (i=0): First row → all '1' cells get dp=1

| Cell | matrix | i=0 or j=0? | dp[i][j] | maxSide |
|------|--------|-------------|----------|---------|
| (0,0) | '1' | Yes (i=0) | **1** | 1 |
| (0,1) | '0' | — | **0** (skip) | 1 |
| (0,2) | '1' | Yes (i=0) | **1** | 1 |
| (0,3) | '0' | — | **0** (skip) | 1 |
| (0,4) | '0' | — | **0** (skip) | 1 |

```
dp = [1, 0, 1, 0, 0]
     [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
maxSide = 1
```

---

**Row 1** (i=1):

**(1,0)**: matrix='1', j=0 → dp[1][0] = **1**, maxSide = 1

**(1,1)**: matrix='0' → dp[1][1] = **0** (skip), maxSide = 1

**(1,2)**: matrix='1', not first row/col →
- top = dp[0][2] = 1
- left = dp[1][1] = 0
- diag = dp[0][1] = 0
- dp[1][2] = min(1, 0, 0) + 1 = **1** (left and diag are 0, caps us)
- maxSide = 1

**(1,3)**: matrix='1', not first row/col →
- top = dp[0][3] = 0
- left = dp[1][2] = 1
- diag = dp[0][2] = 1
- dp[1][3] = min(0, 1, 1) + 1 = **1** (top is 0, caps us)
- maxSide = 1

**(1,4)**: matrix='1', not first row/col →
- top = dp[0][4] = 0
- left = dp[1][3] = 1
- diag = dp[0][3] = 0
- dp[1][4] = min(0, 1, 0) + 1 = **1**
- maxSide = 1

```
dp = [1, 0, 1, 0, 0]
     [1, 0, 1, 1, 1]
     [0, 0, 0, 0, 0]
     [0, 0, 0, 0, 0]
maxSide = 1
```

---

**Row 2** (i=2): ⭐ This is where the big square shows up!

**(2,0)**: matrix='1', j=0 → dp[2][0] = **1**, maxSide = 1

**(2,1)**: matrix='1', not first row/col →
- top = dp[1][1] = 0
- left = dp[2][0] = 1
- diag = dp[1][0] = 1
- dp[2][1] = min(0, 1, 1) + 1 = **1** (top=0 kills it)
- maxSide = 1

**(2,2)**: matrix='1', not first row/col →
- top = dp[1][2] = 1
- left = dp[2][1] = 1
- diag = dp[1][1] = 0
- dp[2][2] = min(1, 1, 0) + 1 = **1** (diag=0 kills it)
- maxSide = 1

**(2,3)**: matrix='1', not first row/col → ⭐⭐⭐
- top = dp[1][3] = 1
- left = dp[2][2] = 1
- diag = dp[1][2] = 1
- dp[2][3] = min(1, 1, 1) + 1 = **2** 🏆
- maxSide = max(1, 2) = **2** 🏆

> **ALL THREE neighbors are 1!** This means we can extend each of their 1×1 squares into a 2×2 square with (2,3) at the bottom-right. This is the 2×2 block at rows 1-2, cols 2-3.

**(2,4)**: matrix='1', not first row/col →
- top = dp[1][4] = 1
- left = dp[2][3] = 2
- diag = dp[1][3] = 1
- dp[2][4] = min(1, 2, 1) + 1 = **2**
- maxSide = 2

```
dp = [1, 0, 1, 0, 0]
     [1, 0, 1, 1, 1]
     [1, 1, 1, 2, 2]  ← two 2×2 squares!
     [0, 0, 0, 0, 0]
maxSide = 2
```

---

**Row 3** (i=3):

**(3,0)**: matrix='1', j=0 → dp[3][0] = **1**, maxSide = 2

**(3,1)**: matrix='0' → dp[3][1] = **0**, maxSide = 2

**(3,2)**: matrix='0' → dp[3][2] = **0**, maxSide = 2

**(3,3)**: matrix='1', not first row/col →
- top = dp[2][3] = 2
- left = dp[3][2] = 0
- diag = dp[2][2] = 1
- dp[3][3] = min(2, 0, 1) + 1 = **1** (left=0 kills any expansion — the '0' at (3,2) blocks it)
- maxSide = 2

**(3,4)**: matrix='0' → dp[3][4] = **0**, maxSide = 2

```
Final dp table:
[1, 0, 1, 0, 0]
[1, 0, 1, 1, 1]
[1, 1, 1, 2, 2]
[1, 0, 0, 1, 0]
maxSide = 2
```

**Final**: return 2 × 2 = **4** ✅

> **Notice**: The dp table is identical to the one from the top-down approach! Same algorithm, same results, just computed in a different order.

---

#### Example 2: `matrix = [["0","1"],["1","0"]]` → Expected: **1**

```
Matrix (2×2):
r0: [ 0  1 ]
r1: [ 1  0 ]
```

**Initial**: maxSide = 0

| Cell | matrix | Rule | top | left | diag | dp[i][j] | maxSide |
|------|--------|------|-----|------|------|----------|---------|
| (0,0) | '0' | skip | — | — | — | **0** | 0 |
| (0,1) | '1' | i=0 | — | — | — | **1** | 1 |
| (1,0) | '1' | j=0 | — | — | — | **1** | 1 |
| (1,1) | '0' | skip | — | — | — | **0** | 1 |

```
Final dp table:
[0, 1]
[1, 0]
maxSide = 1
```

**Final**: return 1 × 1 = **1** ✅

> The two 1s are at (0,1) and (1,0) — diagonal from each other. They can't form a 2×2 square because (0,0) and (1,1) are both 0.

---

#### Example 3: `matrix = [["0"]]` → Expected: **0**

| Cell | matrix | Rule | dp[i][j] | maxSide |
|------|--------|------|----------|---------|
| (0,0) | '0' | skip | **0** | 0 |

**Final**: return 0 × 0 = **0** ✅

---

---

## Comparison of All 3 Approaches

| Approach | Time | Space | Notes |
|----------|------|-------|-------|
| **Brute Force** (expand squares) | O(m × n × min(m,n)²) | O(1) | Slow! Checks every possible square cell by cell. |
| **Top-Down DP** (recursive + memo) | O(m × n) | O(m × n) | Fast! But has recursion overhead. |
| **Bottom-Up DP** (tabulation) | O(m × n) | O(m × n) | Fastest in practice! No recursion. Array-based. Best for interviews. |

> **Takeaway**: Brute Force → Top-Down DP → Bottom-Up DP is the natural progression. Brute force to understand the problem, then DP to make it efficient. Top-down is easier to derive from brute force intuition, bottom-up is the cleanest final solution.
