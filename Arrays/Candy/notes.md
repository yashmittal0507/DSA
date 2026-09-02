### [Leetcode 135. Candy](https://leetcode.com/problems/candy/description/)

---

### Problem Statement

There are `n` children standing in a line. Each child is assigned a rating value given in the integer array `ratings`.

You are giving candies to these children subjected to the following requirements:

1. Each child must have **at least one** candy.
2. Children with a **higher rating** than their neighbor must get **more candies** than that neighbor.

Return the **minimum** number of candies you need to have to distribute the candies to the children.

**Constraints:**
- `n == ratings.length`
- `1 <= n <= 2 * 10^4`
- `0 <= ratings[i] <= 2 * 10^4`

---

### Understanding the Problem

Imagine you're a teacher lining up students and handing out candies. Every student must get **at least 1** candy. But if a student has a **higher rating** than the student standing directly **next to them** (either left or right), that student must get **more candies** than their neighbor.

Your goal: give out as **few candies as possible** while satisfying both rules.

Key things to notice:
1. Each child has **two neighbors** (left and right), except the first and last child who have only one neighbor each.
2. We only compare **adjacent** children — not all children against each other.
3. If two adjacent children have the **same rating**, there's **no requirement** that they get the same number of candies. One could get more or fewer.
4. We want the **minimum total** candies — so we should give each child the smallest number of candies that still satisfies the constraints.

---

### Building Intuition Using an Example

Let's take `ratings = [1, 0, 2]`.

```
Child:    0     1     2
Rating:   1     0     2
```

Let's think about what each child deserves:
- Child 0 (rating 1) vs Child 1 (rating 0): Child 0 has a **higher** rating → Child 0 must get **more** candies than Child 1.
- Child 1 (rating 0) vs Child 2 (rating 2): Child 2 has a **higher** rating → Child 2 must get **more** candies than Child 1.

Since Child 1 has the lowest rating among its neighbors, give Child 1 the minimum: **1 candy**.
- Child 0 must get more than Child 1 → at least **2 candies**.
- Child 2 must get more than Child 1 → at least **2 candies**.

```
Child:    0     1     2
Rating:   1     0     2
Candies:  2     1     2   → Total = 5
```

**Brute Force Idea:** Start by giving everyone 1 candy. Then keep scanning left-to-right and right-to-left, fixing violations (ensuring every child with a higher rating gets more candies than their neighbor). Repeat until there are no more violations. This is like "bubble sort" for candy assignments — potentially `O(N²)`.

**Optimized Idea:** Instead of repeatedly scanning, we can do exactly **two passes** — one left-to-right (handling left neighbors) and one right-to-left (handling right neighbors). Each pass takes `O(N)`, and combining them gives us the correct minimum in `O(N)` total time.

---

### Brute Force Approach — Repeated Scanning Until No Violations

#### Algorithm Steps

1. Create a `candies` array of size `n`, initialized to `1` (everyone gets at least 1 candy).
2. Set a flag `changed = true`.
3. While `changed` is `true`:
   - Set `changed = false`.
   - Scan **left-to-right** (i = 1 to n-1): if `ratings[i] > ratings[i-1]` and `candies[i] <= candies[i-1]`, set `candies[i] = candies[i-1] + 1` and mark `changed = true`.
   - Scan **right-to-left** (i = n-2 to 0): if `ratings[i] > ratings[i+1]` and `candies[i] <= candies[i+1]`, set `candies[i] = candies[i+1] + 1` and mark `changed = true`.
4. Return the sum of all values in `candies`.

#### Code

```js
var candy = function(ratings) {
    const n = ratings.length;
    const candies = new Array(n).fill(1);

    let changed = true;

    while (changed) {
        changed = false;

        for (let i = 1; i < n; i++) {
            if (ratings[i] > ratings[i - 1] && candies[i] <= candies[i - 1]) {
                candies[i] = candies[i - 1] + 1;
                changed = true;
            }
        }

        for (let i = n - 2; i >= 0; i--) {
            if (ratings[i] > ratings[i + 1] && candies[i] <= candies[i + 1]) {
                candies[i] = candies[i + 1] + 1;
                changed = true;
            }
        }
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
```

#### Line-by-Line Code Explanation

```js
var candy = function(ratings) {
```
- Define the main function taking the `ratings` array.

```js
    const n = ratings.length;
```
- Store the number of children.

```js
    const candies = new Array(n).fill(1);
```
- Create an array of size `n`, giving every child 1 candy to start (satisfies rule 1: each child gets at least 1).

```js
    let changed = true;
```
- A flag to track whether we made any changes in the current iteration. We start with `true` to enter the loop.

```js
    while (changed) {
```
- Keep looping as long as we're still fixing violations. Once a full pass makes no changes, we're done.

```js
        changed = false;
```
- At the start of each iteration, assume no changes. If we find a violation, we'll set it back to `true`.

```js
        for (let i = 1; i < n; i++) {
```
- **Left-to-right pass:** Start from child 1 (since child 0 has no left neighbor).

```js
            if (ratings[i] > ratings[i - 1] && candies[i] <= candies[i - 1]) {
```
- Check: does child `i` have a higher rating than child `i-1` (left neighbor), but does NOT have more candies? If so, it's a violation.

```js
                candies[i] = candies[i - 1] + 1;
```
- Fix the violation: give child `i` one more candy than their left neighbor.

```js
                changed = true;
```
- Mark that we made a change — we need to loop again to check for cascading effects.

```js
            }
        }
```
- End of left-to-right pass.

```js
        for (let i = n - 2; i >= 0; i--) {
```
- **Right-to-left pass:** Start from child `n-2` (since the last child has no right neighbor).

```js
            if (ratings[i] > ratings[i + 1] && candies[i] <= candies[i + 1]) {
```
- Check: does child `i` have a higher rating than child `i+1` (right neighbor), but does NOT have more candies? If so, it's a violation.

```js
                candies[i] = candies[i + 1] + 1;
```
- Fix the violation: give child `i` one more candy than their right neighbor.

```js
                changed = true;
```
- Mark that a change was made.

```js
            }
        }
    }
```
- End of right-to-left pass and while loop.

```js
    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
```
- Sum up all the candies and return the total.

---

#### Dry Run — Brute Force

##### Example 1: `ratings = [1, 0, 2]`
`n = 3`

**Initial:** `candies = [1, 1, 1]`

**Iteration 1 (`changed` starts as `false`):**

Left-to-right pass (i = 1 to 2):

| `i` | `ratings[i]` | `ratings[i-1]` | `ratings[i] > ratings[i-1]?` | `candies[i] <= candies[i-1]?` | Action | `candies` |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | No | — | Skip | [1, 1, 1] |
| 2 | 2 | 0 | Yes | 1 <= 1 → Yes | `candies[2] = 1 + 1 = 2`, `changed = true` | [1, 1, 2] |

Right-to-left pass (i = 1 to 0):

| `i` | `ratings[i]` | `ratings[i+1]` | `ratings[i] > ratings[i+1]?` | `candies[i] <= candies[i+1]?` | Action | `candies` |
|---|---|---|---|---|---|---|
| 1 | 0 | 2 | No | — | Skip | [1, 1, 2] |
| 0 | 1 | 0 | Yes | 1 <= 1 → Yes | `candies[0] = 1 + 1 = 2`, `changed = true` | [2, 1, 2] |

`changed = true` → loop again.

**Iteration 2 (`changed` starts as `false`):**

Left-to-right pass:

| `i` | Check | Action | `candies` |
|---|---|---|---|
| 1 | 0 > 1? No | Skip | [2, 1, 2] |
| 2 | 2 > 0? Yes, 2 <= 1? No | Skip | [2, 1, 2] |

Right-to-left pass:

| `i` | Check | Action | `candies` |
|---|---|---|---|
| 1 | 0 > 2? No | Skip | [2, 1, 2] |
| 0 | 1 > 0? Yes, 2 <= 1? No | Skip | [2, 1, 2] |

`changed = false` → exit loop.

**Total = 2 + 1 + 2 = 5** ✅

##### Example 2: `ratings = [1, 2, 2]`
`n = 3`

**Initial:** `candies = [1, 1, 1]`

**Iteration 1 (`changed` starts as `false`):**

Left-to-right pass:

| `i` | `ratings[i]` | `ratings[i-1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 > 1? Yes, 1 <= 1? Yes | `candies[1] = 2`, `changed = true` | [1, 2, 1] |
| 2 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1] |

Right-to-left pass:

| `i` | `ratings[i]` | `ratings[i+1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1] |
| 0 | 1 | 2 | 1 > 2? No | Skip | [1, 2, 1] |

`changed = true` → loop again.

**Iteration 2 (`changed` starts as `false`):**

Left-to-right: no violations. Right-to-left: no violations. `changed = false` → exit.

**Total = 1 + 2 + 1 = 4** ✅

##### Example 3: `ratings = [1, 3, 2, 2, 1]`
`n = 5`

**Initial:** `candies = [1, 1, 1, 1, 1]`

**Iteration 1:**

Left-to-right pass:

| `i` | `ratings[i]` | `ratings[i-1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 3 | 1 | 3 > 1? Yes, 1 <= 1? Yes | `candies[1] = 2`, `changed = true` | [1, 2, 1, 1, 1] |
| 2 | 2 | 3 | 2 > 3? No | Skip | [1, 2, 1, 1, 1] |
| 3 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1, 1, 1] |
| 4 | 1 | 2 | 1 > 2? No | Skip | [1, 2, 1, 1, 1] |

Right-to-left pass:

| `i` | `ratings[i]` | `ratings[i+1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 3 | 2 | 1 | 2 > 1? Yes, 1 <= 1? Yes | `candies[3] = 2`, `changed = true` | [1, 2, 1, 2, 1] |
| 2 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1, 2, 1] |
| 1 | 3 | 2 | 3 > 2? Yes, 2 <= 1? No | Skip | [1, 2, 1, 2, 1] |
| 0 | 1 | 3 | 1 > 3? No | Skip | [1, 2, 1, 2, 1] |

`changed = true` → loop again.

**Iteration 2:**

Left-to-right: no violations. Right-to-left: no violations. `changed = false` → exit.

**Total = 1 + 2 + 1 + 2 + 1 = 7** ✅

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N²)** | In the worst case (e.g., a strictly increasing or decreasing sequence), each iteration of the while loop fixes violations that may cascade. Each full scan (left-to-right + right-to-left) is `O(N)`. In the worst case, we may need up to `O(N)` iterations before all violations are resolved. Total: `O(N) × O(N) = O(N²)`. |
| **Space** | **O(N)** | We use the `candies` array of size `N`. No other data structures grow with input size. |

---

### Optimized Approach — Two-Pass Greedy

#### The Key Insight

The brute force repeatedly scans because fixing one direction may break the other. But notice that:

1. **Left neighbor constraint** ("if a child has a higher rating than their **left** neighbor, they must have more candies") can be fully resolved in a **single left-to-right pass**.
2. **Right neighbor constraint** ("if a child has a higher rating than their **right** neighbor, they must have more candies") can be fully resolved in a **single right-to-left pass**.
3. To satisfy **both** constraints simultaneously, we simply take the **maximum** of what each pass requires.

This eliminates the need for repeated scanning!

#### Beginner-Friendly Explanation — Breaking It Down Step by Step

##### 🍬 Real-World Analogy: Two Teachers Grading

Imagine two teachers each independently assign candy counts:

- **Teacher A** walks left-to-right: "If this child's rating is higher than the child to the left, give them one more candy than the left child. Otherwise, give them 1."
- **Teacher B** walks right-to-left: "If this child's rating is higher than the child to the right, give them one more candy than the right child. Otherwise, give them 1."

Each teacher only considers **one direction**. To satisfy **both** neighbors, we take the **higher** of the two teachers' assignments for each child. This guarantees both constraints are met.

##### 🔍 Visual Walkthrough

Take `ratings = [1, 3, 2, 2, 1]`:

```
Step 1: Start with everyone getting 1 candy
Candies:  [1, 1, 1, 1, 1]

Step 2: Left-to-right pass (handle LEFT neighbor)
         Compare each child with the one to their LEFT.
         If rating goes UP, give one more candy.

Child 0: No left neighbor → stays 1
Child 1: rating 3 > rating 1 (child 0) → candies[1] = candies[0] + 1 = 2
Child 2: rating 2 < rating 3 (child 1) → no increase → stays 1
Child 3: rating 2 = rating 2 (child 2) → no increase → stays 1
Child 4: rating 1 < rating 2 (child 3) → no increase → stays 1

After left-to-right: [1, 2, 1, 1, 1]
✅ All LEFT neighbor constraints satisfied.

Step 3: Right-to-left pass (handle RIGHT neighbor)
         Compare each child with the one to their RIGHT.
         If rating goes UP, give one more candy.
         Take the MAX of the current value and what this pass needs.

Child 4: No right neighbor → stays 1
Child 3: rating 2 > rating 1 (child 4) → needs at least candies[4] + 1 = 2
         Currently has 1, so candies[3] = max(1, 2) = 2
Child 2: rating 2 = rating 2 (child 3) → no increase → stays 1
         Currently has 1, so candies[2] = max(1, 1) = 1
Child 1: rating 3 > rating 2 (child 2) → needs at least candies[2] + 1 = 2
         Currently has 2, so candies[1] = max(2, 2) = 2
Child 0: rating 1 < rating 3 (child 1) → no increase
         Currently has 1, so stays 1

After right-to-left: [1, 2, 1, 2, 1]
✅ All RIGHT neighbor constraints also satisfied.
```

**Total = 1 + 2 + 1 + 2 + 1 = 7** ✅

##### 🤔 Why Does Taking the Max Work?

After the left-to-right pass, every child has enough candies relative to their **left** neighbor. After the right-to-left pass, we want to ensure they also have enough relative to their **right** neighbor.

If we just overwrote the values in the right-to-left pass, we might break the left-neighbor constraint we already fixed. By taking the **maximum**, we guarantee:
- The value is **at least** what the left-to-right pass assigned → left constraint holds.
- The value is **at least** what the right-to-left pass needs → right constraint holds.

Both constraints are satisfied simultaneously, and since we only increase to the minimum needed, the total is minimized.

#### Algorithm Steps

1. Create a `candies` array of size `n`, initialized to `1`.
2. **Left-to-right pass:** For `i` from `1` to `n-1`, if `ratings[i] > ratings[i-1]`, set `candies[i] = candies[i-1] + 1`.
3. **Right-to-left pass:** For `i` from `n-2` to `0`, if `ratings[i] > ratings[i+1]`, set `candies[i] = max(candies[i], candies[i+1] + 1)`.
4. Return the sum of `candies`.

#### Code

```js
var candy = function(ratings) {
    const n = ratings.length;
    const candies = new Array(n).fill(1);

    // Left-to-right pass: satisfy left neighbor constraint
    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            candies[i] = candies[i - 1] + 1;
        }
    }

    // Right-to-left pass: satisfy right neighbor constraint
    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            candies[i] = Math.max(candies[i], candies[i + 1] + 1);
        }
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
```

#### Line-by-Line Code Explanation

```js
var candy = function(ratings) {
```
- Define the main function taking the `ratings` array.

```js
    const n = ratings.length;
```
- Store the number of children.

```js
    const candies = new Array(n).fill(1);
```
- Create an array of size `n`, initializing every child with 1 candy. This satisfies the base rule that each child must get at least 1 candy.

```js
    // Left-to-right pass: satisfy left neighbor constraint
    for (let i = 1; i < n; i++) {
```
- Scan from child 1 to child `n-1`. We start at 1 because child 0 has no left neighbor.

```js
        if (ratings[i] > ratings[i - 1]) {
```
- If the current child has a higher rating than their left neighbor...

```js
            candies[i] = candies[i - 1] + 1;
```
- ...give them exactly one more candy than the left neighbor. This is the minimum needed to satisfy the left-neighbor constraint.

```js
        }
    }
```
- End of left-to-right pass. After this, all left-neighbor constraints are satisfied.

```js
    // Right-to-left pass: satisfy right neighbor constraint
    for (let i = n - 2; i >= 0; i--) {
```
- Scan from child `n-2` down to child 0. We start at `n-2` because the last child has no right neighbor.

```js
        if (ratings[i] > ratings[i + 1]) {
```
- If the current child has a higher rating than their right neighbor...

```js
            candies[i] = Math.max(candies[i], candies[i + 1] + 1);
```
- ...they need at least `candies[i+1] + 1` to satisfy the right-neighbor constraint. But we take the `max` with their current value to avoid breaking the left-neighbor constraint that was already satisfied. This is the critical step that makes the two-pass approach work!

```js
        }
    }
```
- End of right-to-left pass. Now **both** constraints are satisfied.

```js
    let total = 0;
    for (let i = 0; i < n; i++) {
        total += candies[i];
    }
    return total;
};
```
- Sum up all the candies and return the total minimum.

---

#### Dry Run — Optimized

##### Example 1: `ratings = [1, 0, 2]`
`n = 3`

**Initial:** `candies = [1, 1, 1]`

**Left-to-right pass (i = 1 to 2):**

| `i` | `ratings[i]` | `ratings[i-1]` | `ratings[i] > ratings[i-1]?` | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 0 | 1 | No | Skip | [1, 1, 1] |
| 2 | 2 | 0 | Yes | `candies[2] = candies[1] + 1 = 2` | [1, 1, 2] |

After left-to-right: `[1, 1, 2]` — left constraints satisfied.

**Right-to-left pass (i = 1 to 0):**

| `i` | `ratings[i]` | `ratings[i+1]` | `ratings[i] > ratings[i+1]?` | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 0 | 2 | No | Skip | [1, 1, 2] |
| 0 | 1 | 0 | Yes | `candies[0] = max(1, candies[1] + 1) = max(1, 2) = 2` | [2, 1, 2] |

**Final:** `candies = [2, 1, 2]`
**Total = 2 + 1 + 2 = 5** ✅

##### Example 2: `ratings = [1, 2, 2]`
`n = 3`

**Initial:** `candies = [1, 1, 1]`

**Left-to-right pass:**

| `i` | `ratings[i]` | `ratings[i-1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 > 1? Yes | `candies[1] = 1 + 1 = 2` | [1, 2, 1] |
| 2 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1] |

**Right-to-left pass:**

| `i` | `ratings[i]` | `ratings[i+1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1] |
| 0 | 1 | 2 | 1 > 2? No | Skip | [1, 2, 1] |

**Final:** `candies = [1, 2, 1]`
**Total = 1 + 2 + 1 = 4** ✅

##### Example 3: `ratings = [1, 3, 2, 2, 1]`
`n = 5`

**Initial:** `candies = [1, 1, 1, 1, 1]`

**Left-to-right pass:**

| `i` | `ratings[i]` | `ratings[i-1]` | Check | Action | `candies` |
|---|---|---|---|---|---|
| 1 | 3 | 1 | 3 > 1? Yes | `candies[1] = 1 + 1 = 2` | [1, 2, 1, 1, 1] |
| 2 | 2 | 3 | 2 > 3? No | Skip | [1, 2, 1, 1, 1] |
| 3 | 2 | 2 | 2 > 2? No | Skip | [1, 2, 1, 1, 1] |
| 4 | 1 | 2 | 1 > 2? No | Skip | [1, 2, 1, 1, 1] |

After left-to-right: `[1, 2, 1, 1, 1]`

**Right-to-left pass:**

| `i` | `ratings[i]` | `ratings[i+1]` | Check | `candies[i+1] + 1` | `max(current, needed)` | `candies` |
|---|---|---|---|---|---|---|
| 3 | 2 | 1 | 2 > 1? Yes | 1 + 1 = 2 | max(1, 2) = 2 | [1, 2, 1, 2, 1] |
| 2 | 2 | 2 | 2 > 2? No | — | Skip | [1, 2, 1, 2, 1] |
| 1 | 3 | 2 | 3 > 2? Yes | 1 + 1 = 2 | max(2, 2) = 2 | [1, 2, 1, 2, 1] |
| 0 | 1 | 3 | 1 > 3? No | — | Skip | [1, 2, 1, 2, 1] |

**Final:** `candies = [1, 2, 1, 2, 1]`
**Total = 1 + 2 + 1 + 2 + 1 = 7** ✅

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We make exactly two passes through the array (one left-to-right, one right-to-left), each doing `O(1)` work per element. Then one final pass to compute the sum. Total: `O(N) + O(N) + O(N) = O(N)`. |
| **Space** | **O(N)** | We use the `candies` array of size `N`. No other data structures grow with input size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force | Optimized (Two-Pass Greedy) |
|---|---|---|
| **Time** | O(N²) | **O(N)** ✅ |
| **Space** | O(N) | **O(N)** ✅ |
| **Approach** | Repeatedly scan left-to-right and right-to-left, fixing violations until no more remain. | Two fixed passes: left-to-right for left-neighbor constraints, right-to-left for right-neighbor constraints. Take `max` to satisfy both. |
| **Efficiency** | Redundant — may re-scan the array many times as fixes cascade. | Elegant — exactly two passes, no repeated work. |
| **Key Insight** | None — keep fixing until stable (like bubble sort). | Left and right neighbor constraints are **independent** and can be resolved in separate passes. Taking the `max` satisfies both simultaneously. |
