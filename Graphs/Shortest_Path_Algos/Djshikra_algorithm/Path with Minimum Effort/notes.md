### [Leetcode 1631: Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/description/)

**Problem Statement:**
You are a hiker preparing for an upcoming hike. You are given `heights`, a 2D array of size `rows × cols`, where `heights[r][c]` represents the height of cell `(r, c)`. You start at the top-left cell `(0, 0)` and you want to travel to the bottom-right cell `(rows-1, cols-1)`. You can move **up, down, left, or right**, and you wish to find a route that requires the **minimum effort**.

A route's **effort** is the **maximum absolute difference in heights between two consecutive cells** of the route.

Return the **minimum effort** required to travel from the top-left cell to the bottom-right cell.

**Examples:**
```
Input: heights = [[1,2,2],[3,8,2],[5,3,5]]
Output: 2
Explanation: Route [1,3,5,3,5] has max abs-diff between consecutive cells = 2.
             Better than [1,2,2,2,5] whose max diff is 3.

Input: heights = [[1,2,3],[3,8,4],[5,3,5]]
Output: 1
Explanation: Route [1,2,3,4,5] has max abs-diff = 1.

Input: heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]
Output: 0
Explanation: A route with no height changes exists (snake through the 1s).
```

**Constraints:**
- `rows == heights.length`
- `cols == heights[i].length`
- `1 <= rows, cols <= 100`
- `1 <= heights[i][j] <= 10^6`

---

### 🧠 Step 1: Understand the Problem in Plain English

You're standing on the **top-left** corner of a grid of heights. You want to walk to the **bottom-right** corner. You can move up / down / left / right.

Every time you step from one cell to an adjacent one, you feel a "tiredness" equal to **how much the height changed**.
- Step from height `1` to height `3` → tiredness = `|1 - 3| = 2`
- Step from height `5` to height `3` → tiredness = `|5 - 3| = 2`
- Step from height `2` to height `8` → tiredness = `|2 - 8| = 6` (ouch — a big jump)

Now here's the twist. The **effort of your whole journey is NOT the total tiredness**. It's just the **single most tiring step** you had to take.

> 🥾 **Real-world analogy:**
> Imagine two hiking trails of the same length:
> - Trail A: one giant cliff, then completely flat ground.
> - Trail B: many small gentle bumps, no cliffs.
>
> Trail A has a much bigger total elevation, but Trail B is the "easier" hike because the **single hardest step** on B is gentler. That single hardest step is what we call **effort**.

**Goal**: find a route from start to finish where the **biggest single step** is **as small as possible**.

---

### 🧠 Step 2: A Tiny Concrete Example

Take this grid:
```
1 2 2
3 8 2
5 3 5
```

Let's compare two possible paths from `(0,0)` to `(2,2)`:

**Path A**: go right, right, down, down → heights `1 → 2 → 2 → 2 → 5`
- Steps: `|1-2|=1`, `|2-2|=0`, `|2-2|=0`, `|2-5|=3`
- Biggest step = **3** → effort of Path A is **3**

**Path B**: go down, down, right, right → heights `1 → 3 → 5 → 3 → 5`
- Steps: `|1-3|=2`, `|3-5|=2`, `|5-3|=2`, `|3-5|=2`
- Biggest step = **2** → effort of Path B is **2**

Path B is better (effort 2 < effort 3). For this grid, the answer is **2** — no path can do better.

> 💡 Notice: Path B is **longer** in total tiredness (2+2+2+2 = 8), but its **biggest single step** is smaller. That's what matters for this problem.

---

### 🧠 Step 3: First Idea — Try Every Path (Brute Force)

The most obvious approach: **try every possible path from start to finish**. For each path, find its biggest step. Return the smallest "biggest step" we've seen.

This is what the brute-force code does using DFS (depth-first search) with backtracking.

**Why it's too slow:** the number of possible paths in a grid is enormous. For a 100×100 grid, it's astronomically large (think `4^10000`). We need a smarter approach.

---

### 🧠 Step 4: A Smarter Idea — Walk Outward From the Start

Instead of planning entire paths upfront, let's **walk outward from the start cell**, exploring nearby cells one at a time, in order of "easiest to reach so far".

Imagine you have a **to-do list** of cells you've discovered. For each cell on the list, you remember the **biggest step you had to take so far** to reach it. Call this number `currEffort`.

Then you repeat:

1. **Pick the cell on the to-do list whose `currEffort` is smallest.** (The "easiest reachable" cell so far.)
2. Look at its 4 neighbours. For each neighbour, ask: *"If I extend my path by one more step into this neighbour, what would the biggest step on this new path be?"*
3. If this new path is **gentler** than any path we knew before for this neighbour, update it.
4. Repeat until you reach the bottom-right corner. The very first time the bottom-right cell becomes the "smallest" on your list, **its `currEffort` is the answer**.

That's the entire algorithm.

---

### 🧠 Step 5: What is `currEffort`? (Step-By-Step)

`currEffort` = **the biggest single step you've taken so far on the path you walked to reach this cell.**

Let me walk through Path B (`1 → 3 → 5 → 3 → 5`) and track `currEffort` step by step:

| Walking step | Now at cell with height | Step just taken | Step size | Biggest step so far (`currEffort`) |
|---|---|---|---|---|
| (start) | 1 | — | — | **0** (no steps yet) |
| 1 | 3 | 1 → 3 | 2 | max(0, 2) = **2** |
| 2 | 5 | 3 → 5 | 2 | max(2, 2) = **2** |
| 3 | 3 | 5 → 3 | 2 | max(2, 2) = **2** |
| 4 | 5 | 3 → 5 | 2 | max(2, 2) = **2** |

When you finally arrive at the destination, `currEffort` **is the answer for this path** (the biggest step you ever took).

> 💡 So `currEffort` is just a number you keep updated as you walk: "what's the worst step on the path I've walked so far?"

---

### 🧠 Step 6: Why Do We Use `max(currEffort, diff)` Instead of `currEffort + diff`?

This is the question that confuses everyone. Let's break it down with one tiny scenario.

Suppose:
- You've walked some path and the worst step you took was 5 (`currEffort = 5`).
- You now take one more step of size 2 (`diff = 2`).

**Question:** What's the biggest step on your new (longer) path?

Two candidates:
- the old worst step: **5**
- the brand-new step you just took: **2**

The biggest one is `5`. So `newEffort = max(5, 2) = 5`. ✓

**Now flip it.** What if your new step is 6 (bigger than the old worst)?
- Old worst: 5
- New step: 6
- New worst: `max(5, 6) = 6` ✓ (the new big step replaces the old "worst")

**That's it.** `max(...)` is the natural way to combine "worst step on the old path" with "the new step I just took" to get "worst step on the new path".

We **don't** add them because effort is **the worst single step**, not the total tiredness.

---

### 🧠 Step 7: Why Does This Greedy Approach Actually Work?

Here's the key idea: **once we pick the cell with the smallest `currEffort` from our to-do list, we will never find a gentler way to reach that cell later.**

Why? Suppose we just popped cell `X` with `currEffort = 3`. Could some future path reach `X` with `currEffort < 3`?

That future path would have to pass through some other cell `Y` first. But `Y` was on our to-do list with some `currEffort ≥ 3` (otherwise we would have picked `Y` instead of `X`). Going from `Y` to `X` only **adds another step** — and `max(...)` of two things is never smaller than either one. So any path through `Y` reaches `X` with effort ≥ 3.

So no future path can do better. We can **finalize** `X` and move on.

> 💡 That's the same reasoning as Dijkstra's classic shortest-path algorithm, just with `max(...)` instead of `+`.

---

### 🤝 Step 8: This Algorithm Has a Name — Dijkstra (Modified)

What we just described **is** Dijkstra's algorithm, with one tiny change:

| | Classic Dijkstra (shortest path) | This problem (minimum effort) |
|---|---|---|
| What does a path's "cost" mean? | the **sum** of step weights | the **max** of step weights |
| Combine old path + new step: | `oldCost + newStep` | `max(oldCost, newStep)` |

> 🎯 **One-sentence summary:**
> *Walk outward from the start, always expanding the cell whose worst-step-so-far is smallest. When extending to a neighbour, the neighbour's new worst-step is `max(your worst-step, the new step)`. The first time the destination becomes "smallest", you have your answer.*

---

### Brute Force Approach: DFS with Backtracking

Try **every possible path** from `(0, 0)` to `(rows-1, cols-1)`. While walking each path, keep track of the **running max** difference. When you reach the destination, take the answer to be the smallest such max across all paths.

#### Algorithm

```
1. answer = Infinity
2. Start a DFS at (0, 0) with currentMax = 0
3. At each cell (r, c):
   a. If (r, c) == destination:
        answer = min(answer, currentMax)
        return
   b. (Pruning) If currentMax >= answer:
        return  ← no path through here can beat what we already have
   c. Mark (r, c) as visited
   d. For each of 4 neighbours (nr, nc):
      - If unvisited and in bounds:
        - diff   = |height[r][c] - height[nr][nc]|
        - newMax = max(currentMax, diff)
        - DFS into (nr, nc) with newMax
   e. Unmark (r, c) as visited (backtrack)
4. Return answer
```

#### Code (JavaScript)

```js
const minimumEffortPathBrute = (heights) => {
    const rows = heights.length;
    const cols = heights[0].length;
    const visited = Array.from({ length: rows }, () => new Array(cols).fill(false));
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let answer = Infinity;

    const dfs = (r, c, currentMax) => {
        // Reached the destination — record the path's max as a candidate answer
        if (r === rows - 1 && c === cols - 1) {
            answer = Math.min(answer, currentMax);
            return;
        }
        // Pruning: any path through this state is already worse than our best
        if (currentMax >= answer) return;

        visited[r][c] = true;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
            if (visited[nr][nc]) continue;
            const diff = Math.abs(heights[r][c] - heights[nr][nc]);
            dfs(nr, nc, Math.max(currentMax, diff));
        }
        visited[r][c] = false; // backtrack so other paths can use this cell
    };

    dfs(0, 0, 0);
    return answer;
};
```

---

#### 🧠 Detailed Walkthrough of the Brute Force Code

Before reading the code line-by-line, let's get the **big picture**. The brute force does exactly what the name says: it tries to walk every possible path from `(0, 0)` to `(rows-1, cols-1)`. Along the way, it tracks the **biggest single step** taken so far (`currentMax`). Whenever it reaches the destination, it updates the answer with the smaller of (best-so-far, this-path's-currentMax).

To do this, it uses a technique called **DFS with backtracking** — it goes deep into one path first, and when it can't go further (or reaches the goal), it "rewinds" and tries a different direction.

---

##### What is `dirs` and why do we need it?

```js
const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```

`dirs` is just a **list of the 4 possible moves** you can make on the grid: up, down, left, right. Each move is represented as a `[deltaRow, deltaCol]` pair — how much the row and column change when you take that step.

| Pair | Means | Visual |
|---|---|---|
| `[-1, 0]` | row goes **down by 1**, col unchanged | move **UP** ↑ |
| `[ 1, 0]` | row goes **up by 1**, col unchanged | move **DOWN** ↓ |
| `[ 0,-1]` | row unchanged, col goes **down by 1** | move **LEFT** ← |
| `[ 0, 1]` | row unchanged, col goes **up by 1** | move **RIGHT** → |

> 💡 Reminder: in a 2D grid, **row index increases as you go DOWN**, and **column index increases as you go RIGHT**. So "up" is `row - 1`, "down" is `row + 1`, etc.

**Why use `dirs` instead of writing 4 separate calls?**

Without `dirs`, you'd have to write the same 5–6 lines of code **four times** (once for each direction):

```js
// Without dirs — repetitive:
// try going up
let nr = r - 1, nc = c;
if (nr >= 0 && !visited[nr][nc]) { ... dfs(nr, nc, ...) }

// try going down
nr = r + 1; nc = c;
if (nr < rows && !visited[nr][nc]) { ... dfs(nr, nc, ...) }

// try going left
nr = r; nc = c - 1;
if (nc >= 0 && !visited[nr][nc]) { ... dfs(nr, nc, ...) }

// try going right
nr = r; nc = c + 1;
if (nc < cols && !visited[nr][nc]) { ... dfs(nr, nc, ...) }
```

With `dirs`, this becomes **one clean loop**:

```js
for (const [dr, dc] of dirs) {
    const nr = r + dr, nc = c + dc;
    // ... same code only written once
}
```

So `dirs` is just a **trick to avoid writing the same code four times**. It's the standard pattern used in 99% of grid problems.

---

##### Line-by-Line Breakdown

```js
const rows = heights.length;
const cols = heights[0].length;
```
Get the dimensions of the grid. We'll need these to check if a cell is out of bounds.

```js
const visited = Array.from({ length: rows }, () => new Array(cols).fill(false));
```
A 2D boolean array of the same shape as the grid. `visited[r][c] = true` means *"this cell is part of the path I'm currently walking"*. We use this to prevent stepping on the same cell twice in the same path (otherwise we'd loop forever — go right, then left, then right, then left...).

> 💡 **Why each row gets its own array:** `Array.from(..., () => new Array(...).fill(false))` creates a brand-new inner array for every row. If we wrote `new Array(rows).fill(new Array(cols).fill(false))`, all rows would **share the same inner array** — modifying one would affect all of them. Subtle bug.

```js
const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```
The 4 moves (explained above).

```js
let answer = Infinity;
```
The smallest "biggest step" we've found across all paths so far. Starts at `Infinity` so the first valid path's effort always becomes the new best.

---

Now the recursive DFS function:

```js
const dfs = (r, c, currentMax) => {
```
Three parameters:
- `r, c` — the cell we're currently standing on
- `currentMax` — the biggest single step we've taken on the path so far to reach `(r, c)`

```js
    if (r === rows - 1 && c === cols - 1) {
        answer = Math.min(answer, currentMax);
        return;
    }
```
**Base case 1: we've reached the destination.** This path is complete. Update `answer` with the smaller of (previous best, this path's biggest step). Then `return` so we don't try to go further from the destination.

```js
    if (currentMax >= answer) return;
```
**Pruning** — an early exit that doesn't change correctness, only speed. If the worst step on the path so far is already as bad as (or worse than) our best-known answer, **no path through here can ever beat the answer**, because adding more steps can only keep `currentMax` the same or grow it. So we abandon this branch.

> 💡 Without pruning, the brute force would try every single path even after it found a great one. Pruning lets us skip "doomed" paths early.

```js
    visited[r][c] = true;
```
Mark this cell as "currently on my path" so I don't accidentally walk back onto it later in this same path.

```js
    for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
```
Loop over the 4 directions. For each direction, compute the neighbour's position `(nr, nc)`.

```js
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
```
**Bounds check.** Skip if the neighbour is outside the grid (e.g. trying to move up from row 0).

```js
        if (visited[nr][nc]) continue;
```
**Cycle prevention.** Skip if this neighbour is already part of my current path. (Can't step on a cell I'm already standing on earlier in the path.)

```js
        const diff = Math.abs(heights[r][c] - heights[nr][nc]);
        dfs(nr, nc, Math.max(currentMax, diff));
```
Calculate the size of the step from current cell to neighbour, then **recurse** into the neighbour with the updated worst-step value: `max(currentMax, diff)`. This is the same `max(...)` logic explained in Step 6 above.

```js
    }
    visited[r][c] = false; // backtrack
};
```
**This is the "backtrack" step.** After we've tried all 4 directions from this cell, we **un-mark** it as visited. Why?

Because the cell might be part of some **other** path we'll try later. Visited only means "on the path I'm currently exploring". Once I'm done exploring all paths that go through this cell, I let it go free.

> 🧠 **Visualizing backtracking:**
> Imagine you're walking through a maze with chalk marks on the floor. You draw a chalk mark every time you enter a room (so you don't loop). When you finish exploring all directions from that room, you **erase your chalk mark before leaving** — so future explorations starting from a different starting room can use this room too.

```js
dfs(0, 0, 0);
return answer;
```
Kick off the recursion at the top-left with `currentMax = 0` (no steps taken yet). When all paths have been explored, return the smallest worst-step we found.

---

##### Tiny Step-by-Step Trace (3×3 example)

Let's trace the first few recursive calls on:
```
heights = [[1, 2, 2],
           [3, 8, 2],
           [5, 3, 5]]
```

**Call 1:** `dfs(0, 0, 0)` — at cell (0,0), height=1, currentMax=0
- Not destination. answer=∞ so pruning skipped. Mark visited[0][0] = true.
- Try 4 directions:
  - `[-1, 0]` → (-1, 0): out of bounds, skip.
  - `[1, 0]`  → (1, 0): in bounds, not visited. diff=|1-3|=2. **Recurse: `dfs(1, 0, max(0, 2)=2)`** → see Call 2
  - `[0, -1]` → (0, -1): out of bounds, skip.
  - `[0, 1]`  → (0, 1): in bounds, not visited. diff=|1-2|=1. **Recurse: `dfs(0, 1, max(0, 1)=1)`** → see Call N (later)
- After all 4 done: visited[0][0] = false (backtrack). Return.

**Call 2:** `dfs(1, 0, 2)` — at cell (1,0), height=3, currentMax=2
- Not destination. Mark visited[1][0] = true.
- Try 4 directions:
  - `[-1, 0]` → (0, 0): visited. Skip.
  - `[1, 0]`  → (2, 0): not visited. diff=|3-5|=2. Recurse: `dfs(2, 0, max(2, 2)=2)`. Continue digging…
  - … and so on until eventually one branch reaches (2, 2).
- After exploring everything from (1, 0): visited[1][0] = false. Return.

The recursion keeps going deeper, eventually some branch reaches (2, 2) and updates `answer`. Then it rewinds (backtracks), tries other branches, and eventually all paths have been explored. The final `answer` holds the minimum effort.

---

##### Why Backtracking Is Crucial

Imagine cell (1, 1) — it could appear on **many different paths**:
- Path A: `(0,0) → (0,1) → (1,1) → (1,2) → (2,2)`
- Path B: `(0,0) → (1,0) → (1,1) → (2,1) → (2,2)`

If we **never** reset `visited[1][1]` back to `false`, then after Path A finishes exploring, `visited[1][1]` would still be `true` — and Path B couldn't use cell (1, 1) at all. We'd miss Path B entirely.

The backtrack step `visited[r][c] = false` ensures **each cell is locked only while it's actively on the path being explored**. Once we move on, the cell becomes available for other path explorations.

---

#### Complexity (Brute Force)

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | `O(4^(M*N))` | At each cell we have up to 4 choices. Even with `visited` and pruning, the number of simple paths in a grid grows exponentially in the worst case. M = rows, N = cols. |
| **Space** | `O(M*N)` | `visited` matrix is O(M*N). Recursion stack can be up to M*N deep. |

> ⚠️ **Why this is too slow:** For a 100×100 grid (LC constraint), 4^10000 is astronomically infeasible. We need a smarter approach.

---

### Optimized Approach: Modified Dijkstra (Min-Heap)

Now we'll turn the "walk outward from the start" idea (Steps 4–8 above) into actual code. The "to-do list" we used in the explanation needs to be a **min-heap** (priority queue) so that each time we ask *"which cell on the list has the smallest `currEffort`?"*, we get the answer in `O(log n)` instead of scanning the whole list.

We also keep a 2D array `effort[r][c]` to remember **the smallest `currEffort` we've ever found for cell `(r, c)`**. If a new way of reaching that cell isn't smaller, we ignore it.

#### Step-by-Step Algorithm

```
1. Create a 2D effort[][] of size rows × cols, fill with Infinity
2. Set effort[0][0] = 0           (starting cell — we haven't taken any step yet)
3. Push (0, 0, 0)  →  (currEffort, row, col)  into a min-heap
4. While the heap is NOT empty:
   a. Pop the entry with the smallest effort:  (currEffort, r, c)
   b. If (r, c) == (rows-1, cols-1)  →  return currEffort     ← we've reached the goal
   c. If currEffort > effort[r][c]   →  continue              ← outdated entry, skip
   d. For each of 4 neighbours (nr, nc):
        diff      = |heights[r][c] - heights[nr][nc]|     (size of the new step)
        newEffort = max(currEffort, diff)                  ← KEY LINE: max, not +
        If newEffort < effort[nr][nc]:
            effort[nr][nc] = newEffort
            push (newEffort, nr, nc) into the heap
5. (fallback if loop ends without early-exit)  return effort[rows-1][cols-1]
```

> 💡 **Why the early exit is safe:** the heap always hands us the cell with the smallest `currEffort`. The first time the destination cell pops out, no other path can reach it more gently (we proved this in Step 7 above). So that `currEffort` is the final answer — no need to keep processing the heap.

---

#### Full Code

```js
import MinHeap from '../optimized_solution_using_priority_queue';

const minimumEffortPath = (heights) => {
    const rows = heights.length;
    const cols = heights[0].length;

    // effort[r][c] = best (smallest) "max-jump" we know for any path (0,0) → (r,c)
    const effort = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
    effort[0][0] = 0;

    // 4 directions: up, down, left, right
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    // Min-heap of [currentEffort, row, col] — orders by first element
    const pq = new MinHeap();
    pq.push([0, 0, 0]);

    while (!pq.isEmpty()) {
        const [currEffort, r, c] = pq.pop();

        // Early termination: first pop of destination = final answer
        if (r === rows - 1 && c === cols - 1) return currEffort;

        // Stale entry check (lazy deletion)
        if (currEffort > effort[r][c]) continue;

        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

            const diff = Math.abs(heights[r][c] - heights[nr][nc]);

            // KEY DIFFERENCE FROM CLASSIC DIJKSTRA:
            // path effort is the MAX edge weight along the path, not the SUM
            const newEffort = Math.max(currEffort, diff);

            if (newEffort < effort[nr][nc]) {
                effort[nr][nc] = newEffort;
                pq.push([newEffort, nr, nc]);
            }
        }
    }

    return effort[rows - 1][cols - 1];
};
```

---

#### Line-by-Line Breakdown

```js
const effort = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
effort[0][0] = 0;
```
- `effort[r][c]` stores the **best max-jump effort** found so far to reach `(r, c)`. Initialize all cells to `Infinity` (unreached). The starting cell has effort `0` (we haven't taken any step yet, so the running max is 0).

```js
const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```
- The 4-direction movement vectors: up, down, left, right. We loop through these to enumerate each cell's neighbours.

```js
const pq = new MinHeap();
pq.push([0, 0, 0]);
```
- The min-heap stores `[currentEffort, row, col]`. The heap orders by the **first element** (effort). We seed it with the start cell at effort 0.

```js
const [currEffort, r, c] = pq.pop();
```
- Pop the cell with the **smallest known effort**. This is the greedy choice — once we pop a cell, no future path can give it a smaller effort (because `max(...)` can only stay the same or grow).

```js
if (r === rows - 1 && c === cols - 1) return currEffort;
```
- **Early exit.** The first time we pop the destination, that effort is final. We can return immediately instead of waiting for the heap to empty.

```js
if (currEffort > effort[r][c]) continue;
```
- **Stale check.** Same idea as in the network-delay problem: we may have pushed several entries for the same cell. If the popped effort is greater than the best known effort, this entry is outdated — skip it.

```js
const diff = Math.abs(heights[r][c] - heights[nr][nc]);
const newEffort = Math.max(currEffort, diff);
```
- **The only line that distinguishes this from classic Dijkstra.** Instead of `currDist + edgeWeight`, we use `max(currEffort, edgeWeight)` — because the path's cost is the running maximum, not the running sum.

```js
if (newEffort < effort[nr][nc]) {
    effort[nr][nc] = newEffort;
    pq.push([newEffort, nr, nc]);
}
```
- **Relaxation.** If we found a way to reach the neighbour with a smaller running max, update it and push the new entry into the heap so the neighbour will be processed later.

---

#### Line-by-Line Mapping to the Algorithm

| What we need to do | Code |
|---|---|
| Init effort matrix to ∞ | `Array.from(..., () => new Array(cols).fill(Infinity))` |
| Source effort = 0 | `effort[0][0] = 0` |
| Push starting cell into heap | `pq.push([0, 0, 0])` |
| Pop cell with smallest effort | `pq.pop()` |
| Early exit at destination | `if (r === rows-1 && c === cols-1) return currEffort` |
| Skip stale entries | `if (currEffort > effort[r][c]) continue` |
| Compute "edge weight" | `Math.abs(heights[r][c] - heights[nr][nc])` |
| Relax with **MAX** (not +) | `newEffort = Math.max(currEffort, diff)` |
| Update + push if better | `if (newEffort < effort[nr][nc]) { … pq.push(…) }` |

---

### Dry Run

**Input:**
```
heights = [[1, 2, 2],
           [3, 8, 2],
           [5, 3, 5]]
```

#### Initial State

```
effort = [[0, ∞, ∞],
          [∞, ∞, ∞],
          [∞, ∞, ∞]]

heap = [(0, 0, 0)]
```

> 💡 Heap entries: `(effort, row, col)`. Heap orders by effort (smallest first).

---

**Iteration 1:** Pop `(0, 0, 0)` — effort 0 at cell (0, 0)

- destination? (0, 0) ≠ (2, 2) → continue
- stale? 0 > effort[0][0] = 0 → no
- Neighbours of (0, 0):

| Neighbour | h-diff | newEffort = max(0, diff) | Current effort | Update? | Push |
|-----------|--------|--------------------------|----------------|---------|------|
| (-1, 0)   | OOB    | —                        | —              | —       | —    |
| (1, 0)    | \|1-3\| = 2 | max(0, 2) = 2       | ∞              | ✅ Yes  | (2, 1, 0) |
| (0, -1)   | OOB    | —                        | —              | —       | —    |
| (0, 1)    | \|1-2\| = 1 | max(0, 1) = 1       | ∞              | ✅ Yes  | (1, 0, 1) |

```
effort = [[0, 1, ∞],
          [2, ∞, ∞],
          [∞, ∞, ∞]]

heap = [(1, 0, 1), (2, 1, 0)]
```

---

**Iteration 2:** Pop `(1, 0, 1)` — effort 1 at cell (0, 1)

- destination? no
- stale? 1 > 1? no
- Neighbours of (0, 1):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (-1, 1)   | OOB    | —         | —       | —       | —    |
| (1, 1)    | \|2-8\| = 6 | max(1, 6) = 6 | ∞ | ✅ Yes  | (6, 1, 1) |
| (0, 0)    | \|2-1\| = 1 | max(1, 1) = 1 | 0 | ❌ no (1 ≮ 0) | — |
| (0, 2)    | \|2-2\| = 0 | max(1, 0) = 1 | ∞ | ✅ Yes  | (1, 0, 2) |

```
effort = [[0, 1, 1],
          [2, 6, ∞],
          [∞, ∞, ∞]]

heap = [(1, 0, 2), (2, 1, 0), (6, 1, 1)]
```

---

**Iteration 3:** Pop `(1, 0, 2)` — effort 1 at cell (0, 2)

- destination? no
- stale? 1 > 1? no
- Neighbours of (0, 2):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (-1, 2)   | OOB    | —         | —       | —       | —    |
| (1, 2)    | \|2-2\| = 0 | max(1, 0) = 1 | ∞ | ✅ Yes  | (1, 1, 2) |
| (0, 1)    | \|2-2\| = 0 | max(1, 0) = 1 | 1 | ❌ no   | — |
| (0, 3)    | OOB    | —         | —       | —       | —    |

```
effort = [[0, 1, 1],
          [2, 6, 1],
          [∞, ∞, ∞]]

heap = [(1, 1, 2), (2, 1, 0), (6, 1, 1)]
```

---

**Iteration 4:** Pop `(1, 1, 2)` — effort 1 at cell (1, 2)

- destination? no
- stale? 1 > 1? no
- Neighbours of (1, 2):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (0, 2)    | 0      | max(1, 0) = 1 | 1   | ❌ no   | — |
| (2, 2)    | \|2-5\| = 3 | max(1, 3) = 3 | ∞ | ✅ Yes  | (3, 2, 2) |
| (1, 1)    | \|2-8\| = 6 | max(1, 6) = 6 | 6 | ❌ no   | — |
| (1, 3)    | OOB    | —         | —       | —       | —    |

```
effort = [[0, 1, 1],
          [2, 6, 1],
          [∞, ∞, 3]]

heap = [(2, 1, 0), (3, 2, 2), (6, 1, 1)]
```

---

**Iteration 5:** Pop `(2, 1, 0)` — effort 2 at cell (1, 0)

- destination? no
- stale? 2 > 2? no
- Neighbours of (1, 0):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (0, 0)    | 2      | max(2, 2) = 2 | 0   | ❌ no   | — |
| (2, 0)    | \|3-5\| = 2 | max(2, 2) = 2 | ∞ | ✅ Yes  | (2, 2, 0) |
| (1, -1)   | OOB    | —         | —       | —       | —    |
| (1, 1)    | \|3-8\| = 5 | max(2, 5) = 5 | 6 | ✅ Yes (5 < 6) | (5, 1, 1) |

```
effort = [[0, 1, 1],
          [2, 5, 1],
          [2, ∞, 3]]

heap = [(2, 2, 0), (3, 2, 2), (5, 1, 1), (6, 1, 1)]
```

> 💡 **Stale entry created!** `(6, 1, 1)` is now stale because we just updated `effort[1][1] = 5` and pushed `(5, 1, 1)`. Both entries for cell (1, 1) live in the heap; the smaller will pop first, and the bigger will be caught by the stale check later.

---

**Iteration 6:** Pop `(2, 2, 0)` — effort 2 at cell (2, 0)

- destination? no
- stale? 2 > 2? no
- Neighbours of (2, 0):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (1, 0)    | 2      | max(2, 2) = 2 | 2   | ❌ no   | — |
| (3, 0)    | OOB    | —         | —       | —       | —    |
| (2, -1)   | OOB    | —         | —       | —       | —    |
| (2, 1)    | \|5-3\| = 2 | max(2, 2) = 2 | ∞ | ✅ Yes  | (2, 2, 1) |

```
effort = [[0, 1, 1],
          [2, 5, 1],
          [2, 2, 3]]

heap = [(2, 2, 1), (3, 2, 2), (5, 1, 1), (6, 1, 1)]
```

---

**Iteration 7:** Pop `(2, 2, 1)` — effort 2 at cell (2, 1)

- destination? no
- stale? 2 > 2? no
- Neighbours of (2, 1):

| Neighbour | h-diff | newEffort | Current | Update? | Push |
|-----------|--------|-----------|---------|---------|------|
| (1, 1)    | \|3-8\| = 5 | max(2, 5) = 5 | 5 | ❌ no   | — |
| (3, 1)    | OOB    | —         | —       | —       | —    |
| (2, 0)    | 2      | max(2, 2) = 2 | 2   | ❌ no   | — |
| (2, 2)    | \|3-5\| = 2 | max(2, 2) = 2 | 3 | ✅ Yes (2 < 3) | (2, 2, 2) |

```
effort = [[0, 1, 1],
          [2, 5, 1],
          [2, 2, 2]]

heap = [(2, 2, 2), (3, 2, 2), (5, 1, 1), (6, 1, 1)]
```

> 💡 Now there are **two heap entries** for cell (2, 2): the fresh `(2, 2, 2)` and the stale `(3, 2, 2)`. The smaller one pops first.

---

**Iteration 8:** Pop `(2, 2, 2)` — effort 2 at cell (2, 2)

- destination? **(2, 2) == (rows-1, cols-1) → YES!**
- **Return 2 ✅**

---

#### ✅ Final Answer = 2

The optimal path is:

```
(0,0) → (1,0) → (2,0) → (2,1) → (2,2)
heights:  1   →  3   →  5   →  3   →  5
abs-diffs:    2     2      2      2
            max = 2
```

Matches the expected output.

---

### Why the Greedy Still Works for "Min-of-Max"

When you pop a cell `(r, c)` with effort `E`:

- `E` is the **smallest effort** among all unfinalized cells in the heap.
- For any **alternative** path that could reach `(r, c)` later, that path goes through some other cell `X` first.
- The effort to reach `X` must be **≥ E** (otherwise `X` would have popped sooner).
- Going from `X` to `(r, c)` only adds more edges, and `max(...)` over those edges is **≥** the effort to reach `X`.
- Therefore, any alternative path to `(r, c)` has effort `≥ E`.

So when we pop `(r, c)` with effort `E`, no future path can do better — `E` is **final**. Same greedy guarantee as classical Dijkstra; only the combination operator (`max` vs `+`) differs.

---

### Time and Space Complexity

#### Brute Force (DFS with backtracking)

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | `O(4^(M*N))` | Each cell branches into up to 4 neighbours. Backtracking explores exponentially many simple paths in the worst case. M = rows, N = cols. |
| **Space** | `O(M*N)` | `visited` matrix is O(M*N). Recursion stack can grow up to M*N deep. |

#### Optimized (Modified Dijkstra with Min-Heap)

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | `O(M*N * log(M*N))` | There are M*N cells (nodes). Each cell can be relaxed up to 4 times (one per neighbour) → O(M*N) heap pushes. Each heap operation is O(log(M*N)). Total = O(M*N · log(M*N)). |
| **Space** | `O(M*N)` | `effort` matrix is O(M*N). The heap holds at most O(M*N) live entries (one per relaxation, ignoring constant factor for stale entries). |

> **Concretely for the LeetCode constraints (rows, cols ≤ 100):**
> - Brute force: ~4^10000 — completely infeasible.
> - Optimized: ~100·100·log(10000) ≈ 130K operations — runs instantly.

---

### Brute Force vs Optimized — At a Glance

| Aspect | Brute Force (DFS) | Optimized (Dijkstra) |
|--------|-------------------|----------------------|
| **Strategy** | Try ALL paths, keep the min-of-max | Greedily expand the cell with smallest max-so-far |
| **Time** | O(4^(M·N)) | O(M·N · log(M·N)) |
| **Space** | O(M·N) | O(M·N) |
| **Handles 100×100?** | ❌ No | ✅ Yes |
| **Why it works** | Exhaustive enumeration | Greedy: once a cell pops, its effort is final |
| **Tracks "visited"?** | Yes (with backtrack) | No (uses stale check on heap entries) |

---

### 🔑 Key Takeaways

1. **Pattern recognition:** "Minimize the **MAX** edge weight along a path" → modified Dijkstra with `max(...)` relaxation.
2. The grid is treated as an **implicit graph** — cells = nodes, adjacent cells = edges with weight = `|height_diff|`.
3. Same heap pattern as classic Dijkstra: stale check, lazy deletion, early exit at destination.
4. **The only line that changes from classic Dijkstra:** `max(currEffort, diff)` instead of `currDist + weight`.
5. Sister problems with the same trick (recognise these in interviews):
   - **LC 778: Swim in Rising Water** — `effort = max(elevation along path)`, almost identical structure.
   - **LC 1102: Path With Maximum Minimum Value** — flip to a **max-heap** and use `min(...)` instead of `max(...)`.
   - **LC 1514: Path with Maximum Probability** — max-heap, replace `+` with `*`.
