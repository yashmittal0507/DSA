### [Last Stone Weight II: LeetCode 1049](https://leetcode.com/problems/last-stone-weight-ii/description/)

---

## Understanding the Problem

You are given an array of integers `stones` where `stones[i]` is the weight of the i-th stone.

**The game:**
- Each turn, pick **any two** stones with weights `x` and `y` (where `x <= y`).
- Smash them together:
  - If `x == y` → **both** stones are destroyed.
  - If `x != y` → the smaller stone is destroyed, and the bigger one becomes weight `y - x`.
- Keep going until **at most 1 stone** is left.
- Return the **smallest possible weight** of the last remaining stone (or 0 if none left).

**LeetCode Examples:**

| # | stones | Answer | Explanation |
|---|--------|--------|-------------|
| 1 | `[2, 7, 4, 1, 8, 1]` | **1** | Optimal smashing sequence gives 1 |
| 2 | `[31, 26, 33, 21, 40]` | **5** | Optimal smashing sequence gives 5 |

> **Example 1 Explanation:** `stones = [2, 7, 4, 1, 8, 1]`
> - Smash 2 and 4 → result 2 → stones become `[2, 7, 1, 8, 1]`
> - Smash 7 and 8 → result 1 → stones become `[2, 1, 1, 1]`
> - Smash 2 and 1 → result 1 → stones become `[1, 1, 1]`
> - Smash 1 and 1 → result 0 → stones become `[1]`
> - Last stone weight = **1**

**Constraints:**
- `1 <= stones.length <= 30`
- `1 <= stones[i] <= 100`

---

## How did we arrive at the approach?

> **Goal of this section:** We'll start with the **simplest possible examples** (2 stones, then 3 stones) and **discover the pattern ourselves**. By the end, the algorithm will feel obvious.

### Step 1: Start with just 2 stones — `[3, 5]`

With only 2 stones, there's no choice to make. We **must** smash them together:

```
Smash 3 and 5 → bigger - smaller = 5 - 3 = 2
Result = 2
```

That's it. The answer is **2**. Simple enough.

But let's write this result differently:

```
Result = 5 - 3 = 2
```

Notice: one stone got a **+** sign (`+5`), the other got a **−** sign (`−3`). Hmm... 🤔

---

### Step 2: Now try 3 stones — `[3, 5, 1]`

With 3 stones, we now have a **choice**: which two do we smash first?

**Option A: Smash 3 and 5 first**
```
Smash 3 and 5 → 5 - 3 = 2       stones left: [2, 1]
Smash 2 and 1 → 2 - 1 = 1       stones left: [1]
Result = 1 ✅
```

**Option B: Smash 3 and 1 first**
```
Smash 3 and 1 → 3 - 1 = 2       stones left: [2, 5]
Smash 2 and 5 → 5 - 2 = 3       stones left: [3]
Result = 3
```

**Option C: Smash 5 and 1 first**
```
Smash 5 and 1 → 5 - 1 = 4       stones left: [4, 3]
Smash 4 and 3 → 4 - 3 = 1       stones left: [1]
Result = 1 ✅
```

Best result = **1** (from Option A or C).

---

### Step 3: 🔍 "Wait — the problem only subtracts! Where does addition come from?"

This is the most important question. The problem says: *smash two stones → subtract the smaller from the bigger*. That's **only subtraction**. So how can a stone ever get a **+** sign?

The answer: **when you smash RESULTS of previous smashes, the nested subtraction flips signs.**

Let's see this happen, very slowly, with Option A:

**Option A: Smash 3 and 5, then smash the result with 1**

```
Step 1: Smash 3 and 5
        Result = 5 - 3 = 2

Step 2: Smash result(2) and 1
        Result = 2 - 1 = 1
```

Now let's **substitute** what `2` actually was:

```
Step 2: Result = 2 - 1
                 ↑
                 this 2 came from (5 - 3)

So:     Result = (5 - 3) - 1
               = 5 - 3 - 1
```

Here, all stones got **minus** signs (except 5 which kept its **plus**). No surprise yet.

Now let's look at **Option B**, which is the interesting one:

**Option B: Smash 3 and 1 first, then smash the result with 5**

```
Step 1: Smash 3 and 1
        Result = 3 - 1 = 2

Step 2: Smash result(2) and 5
        5 is bigger, so: Result = 5 - 2 = 3
```

Now substitute what `2` actually was:

```
Step 2: Result = 5 - 2
                     ↑
                     this 2 came from (3 - 1)

So:     Result = 5 - (3 - 1)         ← here's the key!
               = 5 - 3 + 1           ← distributing the minus FLIPS the sign of 1!
```

**🔑 There it is!** Stone `1` was subtracted in Step 1 (`3 - 1`), but then the **entire result** was subtracted in Step 2 (`5 - result`). The double subtraction turned stone `1`'s sign from `−` to `+`!

```
5 - (3 - 1)
     ↑   ↑
     |   This minus gets FLIPPED by the outer minus → becomes +1
     This stays minus → −3

Result: 5 - 3 + 1 = +5 −3 +1
        ↑           
        Signs: +5, −3, +1
```

**This is basic math: `a - (b - c) = a - b + c`**. The outer subtraction flips the inner subtraction into addition!

#### So where do + signs come from?

Every time a smash result gets used as the **smaller stone** in a later smash, the outer subtraction **flips** all the signs inside. This means:

- A stone that was subtracted earlier can become **added** (if its result gets subtracted again)
- Through chains of smashing, any stone can end up with either a `+` or `−` sign

Let's verify — all three options from Step 2, expanded:

**Option A:** `(5 - 3) - 1 = 5 - 3 - 1 = 1`
→ Signs: `−3, +5, −1`

**Option B:** `5 - (3 - 1) = 5 - 3 + 1 = 3`
→ Signs: `−3, +5, +1` ← stone 1 got a **+** because of nested subtraction!

**Option C:** `(5 - 1) - 3 = 5 - 1 - 3 = 1`
→ Signs: `−3, +5, −1`

**Every smashing sequence gives each stone a `+` or `−` sign.** The smashing order just determines WHICH sign each stone gets.

```
Option A: -3 +5 -1 = 1
Option B: -3 +5 +1 = 3      ← stone 1 flipped from − to + due to nested subtraction!
```

> **💡 Key realization for a beginner:** You're right that each individual smash only does subtraction (`y - x`). But when you **chain** smashes (smash results with other stones), the math naturally produces **both + and − signs** via the distributive property `a - (b - c) = a - b + c`. So every smashing game is secretly a +/− sign assignment problem!

The smashing process is just deciding: does this stone get a **plus** or a **minus**?

---

### Step 4: Let's verify this with all possible sign assignments for `[3, 5, 1]`

If every stone gets a `+` or `−`, there are 2³ = 8 possibilities:

| # | Expression | Result | \|Result\| |
|---|------------|--------|------------|
| 1 | `+3 +5 +1` | 9 | 9 |
| 2 | `+3 +5 −1` | 7 | 7 |
| 3 | `+3 −5 +1` | −1 | 1 ✅ |
| 4 | `+3 −5 −1` | −3 | 3 |
| 5 | `−3 +5 +1` | 3 | 3 |
| 6 | `−3 +5 −1` | 1 | 1 ✅ |
| 7 | `−3 −5 +1` | −7 | 7 |
| 8 | `−3 −5 −1` | −9 | 9 |

Minimum `|Result|` = **1** ← Same answer we got from smashing! ✅

> **🔑 Big Insight #1:** No matter how you smash the stones, the final result always equals some expression where each stone has a `+` or `−` sign. So instead of thinking about **"which two stones to smash and in what order"**, we can just think about **"which sign to put on each stone"**.
>
> This massively simplifies the problem! Instead of a complicated game, it's just: **try all +/− assignments, return the minimum |sum|.**

---

### Step 5: Another way to see it — splitting into two groups

Look at the best result from Step 4:

```
+3 −5 +1 = −1     → |−1| = 1
```

The **+ stones** = {3, 1} → sum = 4
The **− stones** = {5}   → sum = 5

Result = |4 − 5| = **1**

So we're really just **splitting stones into two piles** and finding the **absolute difference** of their sums!

```
Pile A: {3, 1}  → sum = 4
Pile B: {5}     → sum = 5
Difference: |4 - 5| = 1
```

> **🔑 Big Insight #2:** The problem is equivalent to: **split all stones into two groups such that the difference between the two group sums is minimized.**

---

### Step 6: Now let's verify with the actual LeetCode example — `[2, 7, 4, 1, 8, 1]`

We said the answer is **1**. Let's find a split that gives 1:

```
Total sum = 2 + 7 + 4 + 1 + 8 + 1 = 23
Half = 23 / 2 = 11.5

We need two groups whose sums are as close as possible.

Try Group A = {4, 7}     → sum = 11
    Group B = {2, 1, 8, 1} → sum = 12
    Difference = |11 - 12| = 1  ✅
```

And indeed, we can smash in this order to get 1:
```
Smash 4 and 2 → 2       (Group B internal smash)
Smash 8 and 7 → 1       (Cross-group smash)
Smash 2 and 1 → 1       
Smash 1 and 1 → 0       
Left with 1 ✅
```

---

### Step 7: How to think about it recursively (building the algorithm)

Now that we know each stone gets a `+` or `−` sign, let's figure out how to **code** this.

#### First attempt: the naive way (what you might try first)

You might think: *"I'll generate all possible sign assignments, compute the sum for each, and pick the minimum."*

Something like:

```
For stones = [3, 5, 1]:
  Assignment 1: [+, +, +] → 3 + 5 + 1 = 9  → |9| = 9
  Assignment 2: [+, +, −] → 3 + 5 − 1 = 7  → |7| = 7
  Assignment 3: [+, −, +] → 3 − 5 + 1 = −1 → |−1| = 1 ✅
  ... and so on for all 8 combinations
```

But to generate all combinations, you'd process stones **one by one**. At each stone, you'd make a choice and move to the next. This is **recursion**!

#### The key question: what information do I need at each step?

Imagine you're standing at stone index `i = 2` (the third stone, value = 1). You've already made choices for stones 0 and 1. What do you need to know?

**Do you need to know the individual choices made for stones 0 and 1?**

Let's say:
- Path A chose: `+3, +5` → sum so far = **8**
- Path B chose: `+3, −5` → sum so far = **−2**

When you're at stone 2, do you care that Path A chose `+3, +5`? Or do you only care that the sum so far is **8**?

**You only care about the sum!** Because:
- If sum so far = 8, then choosing `+1` gives `8 + 1 = 9`, choosing `−1` gives `8 − 1 = 7`
- If sum so far = 8 via *any different set of choices*, the results would be **exactly the same**

The individual choices don't matter — only their **cumulative effect** (the running sum) matters.

#### So what do we need to track?

Only **two things**:
1. **Which stone am I at?** → `i` (the index)
2. **What is the sum of all my choices so far?** → `currentSum`

That's it! These two values completely describe our current state. This is where `currentSum` comes from — it's simply **keeping a running total** as we assign signs one by one.

#### Let's trace this with `[3, 5]` to see currentSum in action:

```
Start: i = 0, currentSum = 0     ← "I haven't assigned any signs yet, sum is 0"

Stone 0 (value = 3):
  Choice A: +3 → currentSum becomes 0 + 3 = 3    ← "I assigned +3, running total is now 3"
  Choice B: −3 → currentSum becomes 0 - 3 = −3   ← "I assigned −3, running total is now −3"

Stone 1 (value = 5) — continuing from currentSum = 3:
  Choice A: +5 → currentSum becomes 3 + 5 = 8  → |8| = 8
  Choice B: −5 → currentSum becomes 3 - 5 = −2 → |−2| = 2  ✅

Stone 1 (value = 5) — continuing from currentSum = −3:
  Choice A: +5 → currentSum becomes −3 + 5 = 2  → |2| = 2  ✅
  Choice B: −5 → currentSum becomes −3 - 5 = −8 → |−8| = 8
```

See? `currentSum` is just the **running total** that gets updated with each choice. It starts at 0, and each stone either adds to it or subtracts from it.

Drawing this as a tree:

```
                    sum = 0
                   /       \
            +3 (sum=3)    −3 (sum=−3)
            /      \        /       \
     +5(sum=8) −5(sum=−2) +5(sum=2) −5(sum=−8)
      |8|=8     |−2|=2     |2|=2     |−8|=8

Left branch:  min(8, 2) = 2
Right branch: min(2, 8) = 2
Final: min(2, 2) = 2 ✅
```

#### Now we can write the function signature

Since we need `i` and `currentSum`, our function is:

```
solve(i, currentSum)    ← "What's the best result I can achieve
                            starting from stone 'i' with running total 'currentSum'?"
```

- When we **assign +** to stone `i`: we call `solve(i + 1, currentSum + stones[i])`
- When we **assign −** to stone `i`: we call `solve(i + 1, currentSum - stones[i])`
- When `i == n` (no more stones): the running total IS the final sum, return `|currentSum|`

This naturally gives us the **recurrence**:

### Step 8: The Recurrence

```
solve(i, currentSum) =
  Base case:
    if i == n:
      return |currentSum|     ← we've assigned signs to all stones, return result

  Recursive case:
    add = solve(i + 1, currentSum + stones[i])   ← assign + to stones[i]
    sub = solve(i + 1, currentSum - stones[i])   ← assign − to stones[i]
    return min(add, sub)                          ← pick whichever sign gives smaller result
```

**Why does the base case return `|currentSum|`?**

Let's understand this step by step with `stones = [3, 5, 1]`:

When `i == n` (i.e., `i == 3`), it means we've already assigned `+` or `−` to **every** stone. The `currentSum` at this point holds the **total signed sum** of all stones.

For example, if we chose `+3, −5, +1`, the calls looked like:

```
solve(i=0, cs=0)    → chose +3
  solve(i=1, cs=3)  → chose −5
    solve(i=2, cs=−2) → chose +1
      solve(i=3, cs=−1) → i == n! All stones processed!
                           currentSum = −1
                           This means: +3 −5 +1 = −1
                           The last stone weight = |−1| = 1
```

**Why absolute value?** Because the sign just tells us which group "won" the smashing. Whether the result is `+1` or `−1`, the remaining stone weighs `1` either way. A stone can't have negative weight!

Think of it like this:
- `currentSum = +3` means Group A was heavier by 3 → last stone = **3**
- `currentSum = −3` means Group B was heavier by 3 → last stone = **3**
- `currentSum = 0` means both groups equal → no stone left = **0**

So we always return `|currentSum|` — the absolute value strips away which group "won" and gives us just the weight.

**What about "if no stones are left, return 0"?**

The problem says: *"If there are no stones left, return 0."* Does this actually happen? **Yes!** It happens when both groups have **equal sums**, so everything cancels out.

Example: `stones = [3, 3]`
```
+3 −3 = 0   → |0| = 0   ← no stone left!
```

In real smashing terms: smash 3 and 3 → `x == y` → both destroyed → nothing left → return 0.

**Our algorithm handles this automatically!** When `currentSum = 0`, we return `|0| = 0`. No special case needed — the `|currentSum|` formula covers all three scenarios:

| currentSum | Meaning | Return value |
|------------|---------|-------------|
| Positive (e.g. `+5`) | Group A heavier, stone remains | `5` |
| Negative (e.g. `−5`) | Group B heavier, stone remains | `5` |
| **Zero (`0`)** | **Both equal, no stone left** | **`0`** ✅ |

**Why `min(add, sub)`?** We want the **smallest possible** last stone weight, so at each stone, we try both signs and pick whichever leads to the better overall result.

> **Summary of what we discovered:**
> 1. Smashing stones = assigning `+` or `−` to each stone
> 2. We want `min(|sum of all signed stones|)`
> 3. This is the same as: split stones into two groups, minimize `|group1_sum − group2_sum|`
> 4. For each stone, we recursively try both `+` and `−`, and return the minimum

---

## 🔗 How is this related to Target Sum? (LeetCode 494)

If you've solved [Target Sum](https://leetcode.com/problems/target-sum/description/), this problem will feel very familiar. Let's compare them side by side:

### The Shared Core Idea

Both problems give you an array and ask you to assign a `+` or `−` sign to each element.

```
Target Sum:           ±nums[0]  ± nums[1]  ± nums[2]  ± ... ± nums[n-1]
Last Stone Weight II: ±stones[0] ± stones[1] ± stones[2] ± ... ± stones[n-1]
```

The **recursion structure is identical** — at each index, you branch into two choices (`+` or `−`) and move to the next index.

### The Only Difference: What you do at the end

| | Target Sum | Last Stone Weight II |
|---|---|---|
| **Question** | How many ways to reach `target`? | What is the **smallest** possible \|sum\|? |
| **Base case returns** | `1` if sum == target, else `0` | `\|currentSum\|` |
| **Combine branches with** | `add + sub` (count ALL ways) | `min(add, sub)` (pick BEST way) |
| **Answer type** | A **count** (number of ways) | A **value** (minimum weight) |

### Side-by-side code comparison

```
// TARGET SUM                          // LAST STONE WEIGHT II
function solve(i, currentSum):         function solve(i, currentSum):
  if i == n:                             if i == n:
    return currentSum == target ? 1 : 0    return |currentSum|
                                       
  add = solve(i+1, cs + nums[i])       add = solve(i+1, cs + stones[i])
  sub = solve(i+1, cs - nums[i])       sub = solve(i+1, cs - stones[i])
                                       
  return add + sub  ← COUNT            return min(add, sub)  ← MINIMIZE
```

> **💡 Key takeaway:** These two problems share the **exact same recursive tree**. The only difference is:
> - **Target Sum** asks: *"How many leaves in this tree have sum == target?"* → **add up** the results
> - **Last Stone Weight II** asks: *"What is the smallest |sum| across all leaves?"* → **take the min**
>
> If you understand one, you understand the other. The recursion, memoization, and state `(index, currentSum)` are all the same!

---

## Brute Force (Recursion)

### Algorithm

```
function solve(stones, i, currentSum):
    if i == stones.length:
        return abs(currentSum)        ← final result is absolute value of the sum

    add = solve(stones, i+1, currentSum + stones[i])   ← try + sign
    sub = solve(stones, i+1, currentSum - stones[i])   ← try − sign

    return min(add, sub)              ← pick the choice that gives smaller result
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var lastStoneWeightII = function(stones) {
    // Start recursion from index 0 with initial sum = 0
    // We try assigning + or - to every stone and return the minimum |sum|
    return solve(stones, 0, 0);
};

function solve(stones, i, currentSum) {
    // BASE CASE: we've assigned +/- to all stones
    // The final result is the absolute value of the total sum
    // because |S1 - S2| = |sum of + stones - sum of - stones| = |currentSum|
    if (i === stones.length) {
        return Math.abs(currentSum);
    }

    // CHOICE 1: Assign '+' sign to stones[i]
    // Add stones[i] to the running sum, move to next stone
    const add = solve(stones, i + 1, currentSum + stones[i]);

    // CHOICE 2: Assign '−' sign to stones[i]
    // Subtract stones[i] from the running sum, move to next stone
    const sub = solve(stones, i + 1, currentSum - stones[i]);

    // Return the MINIMUM of both choices
    // We want the smallest possible last stone weight
    return Math.min(add, sub);
}
```

### Code (Python) — with line-by-line explanation

```python
def lastStoneWeightII(stones):
    # Kick off recursion: start at index 0, running sum = 0
    return solve(stones, 0, 0)

def solve(stones, i, current_sum):
    # BASE CASE: all stones have been assigned + or - signs
    # Return absolute value of the total signed sum
    # This equals the last remaining stone's weight
    if i == len(stones):
        return abs(current_sum)

    # CHOICE 1: assign '+' to stones[i], add it to running sum
    add = solve(stones, i + 1, current_sum + stones[i])

    # CHOICE 2: assign '−' to stones[i], subtract it from running sum
    sub = solve(stones, i + 1, current_sum - stones[i])

    # Pick the minimum — we want the smallest possible result
    return min(add, sub)
```

### Why is this slow?

Each stone branches into **2** choices, so total recursive calls = **2^n**.

**Time:** O(2^n) — exponential!
**Space:** O(n) — recursion stack depth (max depth = n stones)

---

## Dry Run (Brute Force): `stones = [3, 5, 1]`

Expected answer: **1**

> We have 3 stones → 2³ = **8 possible paths**. Small enough to trace the **entire** recursion tree!

### Full recursion tree

```
                              solve(i=0, cs=0)
                              stones[0] = 3
                            /                  \
                     +3                           −3
                solve(i=1, cs=3)            solve(i=1, cs=−3)
                stones[1] = 5               stones[1] = 5
               /            \               /             \
           +5              −5           +5               −5
    solve(i=2,cs=8)  solve(i=2,cs=−2) solve(i=2,cs=2) solve(i=2,cs=−8)
    stones[2]=1      stones[2]=1      stones[2]=1      stones[2]=1
     /      \         /      \         /      \          /      \
   +1      −1       +1      −1      +1      −1        +1      −1
 i=3      i=3      i=3     i=3    i=3      i=3      i=3      i=3
 cs=9     cs=7    cs=−1    cs=−3   cs=3     cs=1    cs=−7    cs=−9
 |9|=9   |7|=7   |−1|=1  |−3|=3   |3|=3   |1|=1   |−7|=7   |−9|=9
```

### Tracing path by path

#### 🔵 PATH 1: `+3, +5, +1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | 0 + 3 = **3** |
| 2 | 1 | 5 | **+5** | 3 | 3 + 5 = **8** |
| 3 | 2 | 1 | **+1** | 8 | 8 + 1 = **9** |

→ i = 3 (done). |9| = **9** ❌

#### 🔵 PATH 2: `+3, +5, −1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | **3** |
| 2 | 1 | 5 | **+5** | 3 | **8** |
| 3 | 2 | 1 | **−1** | 8 | 8 − 1 = **7** |

→ i = 3 (done). |7| = **7** ❌

#### 🔵 PATH 3: `+3, −5, +1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | **3** |
| 2 | 1 | 5 | **−5** | 3 | 3 − 5 = **−2** |
| 3 | 2 | 1 | **+1** | −2 | −2 + 1 = **−1** |

→ i = 3 (done). |−1| = **1** ✅ 🎉

#### 🔵 PATH 4: `+3, −5, −1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | **3** |
| 2 | 1 | 5 | **−5** | 3 | **−2** |
| 3 | 2 | 1 | **−1** | −2 | −2 − 1 = **−3** |

→ i = 3 (done). |−3| = **3** ❌

#### 🔵 PATH 5: `−3, +5, +1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | 0 − 3 = **−3** |
| 2 | 1 | 5 | **+5** | −3 | −3 + 5 = **2** |
| 3 | 2 | 1 | **+1** | 2 | 2 + 1 = **3** |

→ i = 3 (done). |3| = **3** ❌

#### 🔵 PATH 6: `−3, +5, −1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | **−3** |
| 2 | 1 | 5 | **+5** | −3 | **2** |
| 3 | 2 | 1 | **−1** | 2 | 2 − 1 = **1** |

→ i = 3 (done). |1| = **1** ✅ 🎉

#### 🔵 PATH 7: `−3, −5, +1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | **−3** |
| 2 | 1 | 5 | **−5** | −3 | −3 − 5 = **−8** |
| 3 | 2 | 1 | **+1** | −8 | −8 + 1 = **−7** |

→ i = 3 (done). |−7| = **7** ❌

#### 🔵 PATH 8: `−3, −5, −1`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | **−3** |
| 2 | 1 | 5 | **−5** | −3 | **−8** |
| 3 | 2 | 1 | **−1** | −8 | −8 − 1 = **−9** |

→ i = 3 (done). |−9| = **9** ❌

### Bubbling up the results — step by step

> Now all 8 leaf nodes have their `|sum|` values. The `min()` calls **bubble up from bottom to top**. Let's trace this step by step:

**Step 1:** `solve(i=2, cs=8)` — its two children returned 9 and 7

```
solve(i=2, cs=8)
  ├── +1 → returned |9| = 9
  └── −1 → returned |7| = 7

add = 9, sub = 7
result = min(9, 7) = 7        ← "if I'm at index 2 with sum=8, the best I can do is 7"
return 7
```

**Step 2:** `solve(i=2, cs=−2)` — its two children returned 1 and 3

```
solve(i=2, cs=−2)
  ├── +1 → returned |−1| = 1  ✅
  └── −1 → returned |−3| = 3

add = 1, sub = 3
result = min(1, 3) = 1        ← "if I'm at index 2 with sum=−2, the best I can do is 1"
return 1
```

**Step 3:** `solve(i=1, cs=3)` — its two children returned 7 and 1

```
solve(i=1, cs=3)
  ├── +5 → solve(i=2, cs=8) returned 7     (from Step 1)
  └── −5 → solve(i=2, cs=−2) returned 1    (from Step 2)

add = 7, sub = 1
result = min(7, 1) = 1        ← "if I'm at index 1 with sum=3, the best I can do is 1"
return 1
```

> 💡 **See what happened?** The min=1 from Step 2 "bubbled up" through Step 3. The path `+3, −5, +1` (which gives |−1|=1) was the best option in this branch, and `min` carried that answer upward.

**Step 4:** `solve(i=2, cs=2)` — its two children returned 3 and 1

```
solve(i=2, cs=2)
  ├── +1 → returned |3| = 3
  └── −1 → returned |1| = 1  ✅

add = 3, sub = 1
result = min(3, 1) = 1        ← "if I'm at index 2 with sum=2, the best I can do is 1"
return 1
```

**Step 5:** `solve(i=2, cs=−8)` — its two children returned 7 and 9

```
solve(i=2, cs=−8)
  ├── +1 → returned |−7| = 7
  └── −1 → returned |−9| = 9

add = 7, sub = 9
result = min(7, 9) = 7        ← "if I'm at index 2 with sum=−8, the best I can do is 7"
return 7
```

**Step 6:** `solve(i=1, cs=−3)` — its two children returned 1 and 7

```
solve(i=1, cs=−3)
  ├── +5 → solve(i=2, cs=2) returned 1     (from Step 4)
  └── −5 → solve(i=2, cs=−8) returned 7    (from Step 5)

add = 1, sub = 7
result = min(1, 7) = 1        ← "if I'm at index 1 with sum=−3, the best I can do is 1"
return 1
```

**Step 7 (FINAL):** `solve(i=0, cs=0)` — its two children returned 1 and 1

```
solve(i=0, cs=0)
  ├── +3 → solve(i=1, cs=3) returned 1     (from Step 3)
  └── −3 → solve(i=1, cs=−3) returned 1    (from Step 6)

add = 1, sub = 1
result = min(1, 1) = 1        ← "the overall best answer is 1"
return 1  ✅
```

### Summary of how min bubbled up

```
                    solve(i=0, cs=0)
                    result = min(1, 1) = 1  ✅    ← FINAL ANSWER
                   /                        \
          solve(i=1, cs=3)            solve(i=1, cs=−3)
          result = min(7, 1) = 1      result = min(1, 7) = 1
         /              \              /              \
  solve(i=2,cs=8)  solve(i=2,cs=−2) solve(i=2,cs=2) solve(i=2,cs=−8)
  min(9,7) = 7    min(1,3) = 1     min(3,1) = 1    min(7,9) = 7
   /     \          /     \          /     \          /     \
  9       7        1       3        3       1        7       9
```

> Each node picks the **smaller** value from its two children and passes it up. The root gets the overall minimum = **1**.

**Answer = 1** ✅

> **Best paths:** `+3, −5, +1 = −1 → |−1| = 1` and `−3, +5, −1 = 1 → |1| = 1`
> Group A = {3, 1} (sum=4) vs Group B = {5} (sum=5), difference = |4−5| = 1.

---

## Dry Run (Brute Force): `stones = [3, 3]` — the "no stone left" case

Expected answer: **0**

> This example shows what happens when `currentSum` becomes **0** — meaning all stones cancel out!

We have 2 stones → 2² = **4 paths**:

### Full recursion tree

```
              solve(i=0, cs=0)
              stones[0] = 3
            /                \
     +3                        −3
  solve(i=1, cs=3)        solve(i=1, cs=−3)
  stones[1] = 3           stones[1] = 3
   /        \               /         \
 +3         −3            +3          −3
i=2        i=2           i=2         i=2
cs=6       cs=0          cs=0        cs=−6
|6|=6    |0|=0 ⭐       |0|=0 ⭐    |−6|=6
```

### Tracing path by path

#### 🔵 PATH 1: `+3, +3`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | **3** |
| 2 | 1 | 3 | **+3** | 3 | 3 + 3 = **6** |

→ i = 2 (done). |6| = **6** ❌

#### 🔵 PATH 2: `+3, −3`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **+3** | 0 | **3** |
| 2 | 1 | 3 | **−3** | 3 | 3 − 3 = **0** |

→ i = 2 (done). currentSum = **0**. |0| = **0** ✅ 🎉

> **This is the "no stone left" case!** Both stones had equal weight, so when smashed: `x == y → both destroyed → nothing left`.
> Our algorithm returns `|0| = 0` automatically — no special handling needed!

#### 🔵 PATH 3: `−3, +3`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | **−3** |
| 2 | 1 | 3 | **+3** | −3 | −3 + 3 = **0** |

→ i = 2 (done). |0| = **0** ✅ 🎉 (same result — signs are just flipped)

#### 🔵 PATH 4: `−3, −3`

| Step | Index (i) | stones[i] | Choice | Sum Before | Sum After |
|------|-----------|-----------|--------|------------|-----------|
| 1 | 0 | 3 | **−3** | 0 | **−3** |
| 2 | 1 | 3 | **−3** | −3 | −3 − 3 = **−6** |

→ i = 2 (done). |−6| = **6** ❌

### Bubbling up

```
solve(i=0, cs=0)
  ├── +3 → solve(i=1, cs=3)
  │        ├── +3 → |6| = 6
  │        └── −3 → |0| = 0  ⭐ no stone left!
  │        return min(6, 0) = 0
  └── −3 → solve(i=1, cs=−3)
           ├── +3 → |0| = 0  ⭐ no stone left!
           └── −3 → |−6| = 6
           return min(0, 6) = 0
  return min(0, 0) = 0 ✅
```

**Answer = 0** ✅

> **What happened in real smashing terms?**
> Smash stone 3 and stone 3 → `x == y` → both stones are destroyed → no stones left → return **0**.
>
> **How did our algorithm handle it?**
> When we assign opposite signs (`+3, −3` or `−3, +3`), the sum cancels to 0. `|0| = 0` gives us the correct answer. The `|currentSum|` formula **naturally handles** the "no stones left" case — it's just the case where the two groups have equal sums!

---

## Dry Run (Brute Force): `stones = [2, 7, 4, 1, 8, 1]`

Expected answer: **1**

> **How to read this dry run:**
> - We have 6 stones. For each stone, we choose **+ or −**.
> - That gives us **2^6 = 64 possible paths**.
> - We walk through the recursion tree, compute `|currentSum|` at every leaf, and pick the **minimum**.
> - Rather than listing all 64 paths, we'll trace the recursion tree showing how results bubble up.

### Understanding the recursion flow

```
"I'm at index i with sum so far = currentSum"
  → Option A: ADD stones[i]   → go to index i+1 with sum = currentSum + stones[i]
  → Option B: SUB stones[i]   → go to index i+1 with sum = currentSum - stones[i]
  → When i reaches 6 (past the last stone), return |currentSum|
  → Parent picks min(resultA, resultB)
```

### Full recursion tree (condensed)

**Starting point:** `solve(i=0, cs=0)`

---

#### Level 0: `solve(i=0, cs=0)` → stones[0] = 2

```
solve(i=0, cs=0)
  ├── ADD (+2) → solve(i=1, cs=2)      ← branch A
  └── SUB (−2) → solve(i=1, cs=-2)     ← branch B
```

---

#### Branch A: `solve(i=1, cs=2)` → stones[1] = 7

```
solve(i=1, cs=2)
  ├── ADD (+7) → solve(i=2, cs=9)
  └── SUB (−7) → solve(i=2, cs=-5)
```

##### Branch A → ADD: `solve(i=2, cs=9)` → stones[2] = 4

```
solve(i=2, cs=9)
  ├── ADD (+4) → solve(i=3, cs=13)
  │     ├── ADD (+1) → solve(i=4, cs=14)
  │     │     ├── ADD (+8) → solve(i=5, cs=22)
  │     │     │     ├── ADD (+1) → i=6, cs=23 → |23| = 23
  │     │     │     └── SUB (−1) → i=6, cs=21 → |21| = 21
  │     │     │     return min(23, 21) = 21
  │     │     └── SUB (−8) → solve(i=5, cs=6)
  │     │           ├── ADD (+1) → i=6, cs=7 → |7| = 7
  │     │           └── SUB (−1) → i=6, cs=5 → |5| = 5
  │     │           return min(7, 5) = 5
  │     │     return min(21, 5) = 5
  │     └── SUB (−1) → solve(i=4, cs=12)
  │           ├── ADD (+8) → solve(i=5, cs=20)
  │           │     ├── ADD (+1) → i=6, cs=21 → |21| = 21
  │           │     └── SUB (−1) → i=6, cs=19 → |19| = 19
  │           │     return min(21, 19) = 19
  │           └── SUB (−8) → solve(i=5, cs=4)
  │                 ├── ADD (+1) → i=6, cs=5 → |5| = 5
  │                 └── SUB (−1) → i=6, cs=3 → |3| = 3
  │                 return min(5, 3) = 3
  │           return min(19, 3) = 3
  │     return min(5, 3) = 3
  └── SUB (−4) → solve(i=3, cs=5)
        ├── ADD (+1) → solve(i=4, cs=6)
        │     ├── ADD (+8) → solve(i=5, cs=14)
        │     │     ├── ADD (+1) → i=6, cs=15 → |15| = 15
        │     │     └── SUB (−1) → i=6, cs=13 → |13| = 13
        │     │     return min(15, 13) = 13
        │     └── SUB (−8) → solve(i=5, cs=-2)
        │           ├── ADD (+1) → i=6, cs=-1 → |−1| = 1
        │           └── SUB (−1) → i=6, cs=-3 → |−3| = 3
        │           return min(1, 3) = 1  ✅ ← found 1!
        │     return min(13, 1) = 1
        └── SUB (−1) → solve(i=4, cs=4)
              ├── ADD (+8) → solve(i=5, cs=12)
              │     ├── ADD (+1) → i=6, cs=13 → |13| = 13
              │     └── SUB (−1) → i=6, cs=11 → |11| = 11
              │     return min(13, 11) = 11
              └── SUB (−8) → solve(i=5, cs=-4)
                    ├── ADD (+1) → i=6, cs=-3 → |−3| = 3
                    └── SUB (−1) → i=6, cs=-5 → |−5| = 5
                    return min(3, 5) = 3
              return min(11, 3) = 3
        return min(1, 3) = 1
  return min(3, 1) = 1             ← Branch A→ADD result = 1
```

> **🎯 Found it!** The path `+2, +7, −4, +1, −8, −1` gives: `2 + 7 − 4 + 1 − 8 − 1 = −3`, and `|−3| = 3`.
> But even better: `+2, +7, −4, +1, −8, +1` gives: `2 + 7 − 4 + 1 − 8 + 1 = −1`, and `|−1| = 1`. ✅

##### Branch A → SUB: `solve(i=2, cs=-5)` → stones[2] = 4

```
solve(i=2, cs=-5)
  ├── ADD (+4) → solve(i=3, cs=-1)
  │     ├── ADD (+1) → solve(i=4, cs=0)
  │     │     ├── ADD (+8) → solve(i=5, cs=8)
  │     │     │     ├── +1 → |9| = 9
  │     │     │     └── −1 → |7| = 7
  │     │     │     return 7
  │     │     └── SUB (−8) → solve(i=5, cs=-8)
  │     │           ├── +1 → |−7| = 7
  │     │           └── −1 → |−9| = 9
  │     │           return 7
  │     │     return min(7, 7) = 7
  │     └── SUB (−1) → solve(i=4, cs=-2)
  │           ├── ADD (+8) → solve(i=5, cs=6)
  │           │     ├── +1 → |7| = 7
  │           │     └── −1 → |5| = 5
  │           │     return 5
  │           └── SUB (−8) → solve(i=5, cs=-10)
  │                 ├── +1 → |−9| = 9
  │                 └── −1 → |−11| = 11
  │                 return 9
  │           return min(5, 9) = 5
  │     return min(7, 5) = 5
  └── SUB (−4) → solve(i=3, cs=-9)
        ├── ADD (+1) → solve(i=4, cs=-8)
        │     ├── ADD (+8) → solve(i=5, cs=0)
        │     │     ├── +1 → |1| = 1  ✅
        │     │     └── −1 → |−1| = 1  ✅
        │     │     return 1
        │     └── SUB (−8) → solve(i=5, cs=-16)
        │           ├── +1 → |−15| = 15
        │           └── −1 → |−17| = 17
        │           return 15
        │     return min(1, 15) = 1
        └── SUB (−1) → solve(i=4, cs=-10)
              ├── ADD (+8) → solve(i=5, cs=-2)
              │     ├── +1 → |−1| = 1  ✅
              │     └── −1 → |−3| = 3
              │     return 1
              └── SUB (−8) → solve(i=5, cs=-18)
                    ├── +1 → |−17| = 17
                    └── −1 → |−19| = 19
                    return 17
              return min(1, 17) = 1
        return min(1, 1) = 1
  return min(5, 1) = 1             ← Branch A→SUB result = 1
```

**Branch A total:** `solve(i=1, cs=2) = min(1, 1) = 1`

---

#### Branch B: `solve(i=1, cs=-2)` → stones[1] = 7

By symmetry and similar expansion (the tree is mirrored with negative starting sum):

```
solve(i=1, cs=-2)
  ├── ADD (+7) → solve(i=2, cs=5)  → evaluates to 1
  └── SUB (−7) → solve(i=2, cs=-9) → evaluates to 1
  return min(1, 1) = 1
```

> **💡 Why 1 again?** Because `|expression| = |−expression|`. Flipping all signs gives the same absolute result. `solve(i=1, cs=-2)` mirrors `solve(i=1, cs=2)` — every path in one has a "flipped" partner in the other with the same `|sum|`.

---

### Final Result

```
solve(i=0, cs=0)
  ├── ADD (+2) → solve(i=1, cs=2) = 1
  └── SUB (−2) → solve(i=1, cs=-2) = 1
  return min(1, 1) = 1 ✅
```

**Answer = 1** ✅

> **Which path gives 1?** One optimal path: `+2, +7, −4, +1, −8, +1`
> Sum = 2 + 7 − 4 + 1 − 8 + 1 = **−1**, |−1| = **1**
> This means Group A = {2, 7, 1, 1} (sum=11) and Group B = {4, 8} (sum=12), difference = |11−12| = 1.

---

## Dry Run (Brute Force): `stones = [31, 26, 33, 21, 40]`

Expected answer: **5**

This has 2^5 = 32 paths. Let's list all paths and their results:

| Path # | Signs: `[31] [26] [33] [21] [40]` | Sum | \|Sum\| |
|--------|-----------------------------------|-----|---------|
| 1 | + + + + + | 151 | 151 |
| 2 | + + + + − | 71 | 71 |
| 3 | + + + − + | 109 | 109 |
| 4 | + + + − − | 29 | 29 |
| 5 | + + − + + | 85 | 85 |
| 6 | + + − + − | 5 | **5** ✅ |
| 7 | + + − − + | 43 | 43 |
| 8 | + + − − − | −37 | 37 |
| 9 | + − + + + | 99 | 99 |
| 10 | + − + + − | 19 | 19 |
| 11 | + − + − + | 57 | 57 |
| 12 | + − + − − | −23 | 23 |
| 13 | + − − + + | 33 | 33 |
| 14 | + − − + − | −47 | 47 |
| 15 | + − − − + | −9 | 9 |
| 16 | + − − − − | −89 | 89 |
| 17 | − + + + + | 89 | 89 |
| 18 | − + + + − | 9 | 9 |
| 19 | − + + − + | 47 | 47 |
| 20 | − + + − − | −33 | 33 |
| 21 | − + − + + | 23 | 23 |
| 22 | − + − + − | −57 | 57 |
| 23 | − + − − + | −19 | 19 |
| 24 | − + − − − | −99 | 99 |
| 25 | − − + + + | 37 | 37 |
| 26 | − − + + − | −43 | 43 |
| 27 | − − + − + | −5 | **5** ✅ |
| 28 | − − + − − | −85 | 85 |
| 29 | − − − + + | −29 | 29 |
| 30 | − − − + − | −109 | 109 |
| 31 | − − − − + | −71 | 71 |
| 32 | − − − − − | −151 | 151 |

**Minimum |sum| = 5** (paths 6 and 27) → Answer = **5** ✅

> **Path 6:** `+31, +26, −33, +21, −40` = 31 + 26 − 33 + 21 − 40 = **5**
> Group A = {31, 26, 21} (sum=78), Group B = {33, 40} (sum=73), |78−73| = 5.

---

## Optimized: DP Top-Down (Memoization)

### Why is the brute force slow?

In the recursion tree, the **same state `(index, currentSum)`** can be reached via different paths. For example:
- Path `+2, −7` gives sum = −5 at index 2
- Some other combination of earlier choices could also arrive at sum = −5 at index 2

The brute force **recomputes the entire subtree** from that point every time. Memoization saves the result so we compute it only once.

### Why a Map/Dictionary? ✅

Our recursive function depends on **two changing inputs**:
1. **`i`** — the current index (0 to n)
2. **`currentSum`** — the running sum (can be negative!)

A **Map** (JavaScript) or **dictionary** (Python) handles negative keys gracefully:

| Problem | 2D Array | Map/Dictionary |
|---------|----------|----------------|
| Negative sums | ❌ Can't use negative array indices | ✅ Keys can be any value: `"2,-5"` |
| Size limits | ❌ Must pre-allocate correct size | ✅ Grows dynamically |
| "Not computed" check | ❌ Hard to distinguish from valid results | ✅ `memo.has(key)` is unambiguous |

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive logic — check if already computed
if memo has key (i, currentSum):
    return memo[(i, currentSum)]            // ← cache HIT, skip!

// ... same logic as before ...

// AFTER computing — save the answer before returning
memo[(i, currentSum)] = result              // ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a memo (map/dictionary)

function solve(stones, i, currentSum):
    BASE CASE:
    if i == stones.length:
        return abs(currentSum)

    MEMO CHECK (new!):
    if (i, currentSum) is in memo:
        return memo[(i, currentSum)]

    RECURSIVE CASE (same as brute force):
    add = solve(stones, i+1, currentSum + stones[i])
    sub = solve(stones, i+1, currentSum - stones[i])
    result = min(add, sub)

    SAVE TO MEMO (new!):
    memo[(i, currentSum)] = result

    return result
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var lastStoneWeightII = function(stones) {
    // Use a Map to store computed results
    // Key format: "i,currentSum" (string key for Map)
    // Value: minimum possible |result| achievable from state (i, currentSum)
    const memo = new Map();

    // Inner recursive function — closure over stones and memo
    const solve = (i, currentSum) => {
        // BASE CASE: we've assigned +/- to all stones
        // The final answer from here is just |currentSum|
        // because there are no more stones to process
        if (i === stones.length) {
            return Math.abs(currentSum);
        }

        // Create a unique key for this state: (index, currentSum)
        // Two calls with the same (i, currentSum) will always produce the same result
        // because the remaining stones and choices are identical
        const key = `${i},${currentSum}`;

        // MEMO CHECK: if we've already solved this exact state, return cached result
        // This prevents recomputing the entire subtree for repeated states
        if (memo.has(key)) return memo.get(key);

        // CHOICE 1: Assign '+' to stones[i] → add it to running sum
        const add = solve(i + 1, currentSum + stones[i]);

        // CHOICE 2: Assign '−' to stones[i] → subtract it from running sum
        const sub = solve(i + 1, currentSum - stones[i]);

        // We want the MINIMUM possible result from either choice
        const result = Math.min(add, sub);

        // SAVE TO MEMO: cache this result so any future call with same (i, currentSum)
        // returns instantly instead of branching into 2^(n-i) recursive calls
        memo.set(key, result);

        // Return the best (minimum) result achievable from this state
        return result;
    };

    // Start from index 0 with sum = 0
    return solve(0, 0);
};
```

### Code (Python) — with line-by-line explanation

```python
def lastStoneWeightII(stones):
    # Dictionary to cache results: key = (index, currentSum), value = min |result|
    memo = {}

    def solve(i, current_sum):
        # BASE CASE: all stones processed
        # Return absolute value of the final signed sum
        # This is the weight of the last remaining stone (or 0)
        if i == len(stones):
            return abs(current_sum)

        # MEMO CHECK: if this (index, sum) state was already computed, return it
        # Avoids redundant work on overlapping subproblems
        if (i, current_sum) in memo:
            return memo[(i, current_sum)]

        # CHOICE 1: assign '+' to stones[i]
        add = solve(i + 1, current_sum + stones[i])

        # CHOICE 2: assign '−' to stones[i]
        sub = solve(i + 1, current_sum - stones[i])

        # Store the minimum result in memo before returning
        result = min(add, sub)
        memo[(i, current_sum)] = result

        return result

    # Start recursion from index 0, initial sum = 0
    return solve(0, 0)
```

### Complexity

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(2^n) — exponential | O(n) call stack |
| **Top-Down DP** | **O(n × totalSum)** | **O(n × totalSum)** for memo + call stack |

#### How did we get O(n × totalSum)? Let's derive it step by step.

**Step 1: What makes brute force slow?**

In brute force, every stone branches into 2 choices. With `n` stones, that's **2^n total calls**.

For `stones = [3, 5, 1]`: 2³ = 8 leaf calls + 7 internal calls = 15 total calls.

**Step 2: What does memoization change?**

With memoization, we **never recompute the same `(i, currentSum)` state twice**. So the question becomes: **how many unique `(i, currentSum)` pairs can exist?**

**Step 3: How many unique values can `i` have?**

`i` goes from `0` to `n`. So there are `n + 1` possible values for `i`.

**Step 4: How many unique values can `currentSum` have?**

This is the key part. `currentSum` is the running total after assigning `+` or `−` to each stone so far.

- **Maximum possible sum:** assign `+` to every stone → `currentSum = +totalSum`
- **Minimum possible sum:** assign `−` to every stone → `currentSum = −totalSum`

So `currentSum` ranges from `−totalSum` to `+totalSum`.

For `stones = [3, 5, 1]`: `totalSum = 9`, so `currentSum` ranges from `−9` to `+9` = **19 possible values** (`2 × 9 + 1`).

In general: `2 × totalSum + 1` possible sum values.

**Step 5: Total unique states**

```
Total unique (i, currentSum) states = (n + 1) × (2 × totalSum + 1)
```

Each state is computed **at most once** (thanks to memo). Each computation does **O(1) work** (just two recursive calls + a min).

So: **Time = O(n × totalSum)** (dropping constants).

**Step 6: Concrete example — `stones = [3, 5, 1]`**

```
n = 3, totalSum = 9

Brute force calls:       2^3 = 8 leaf calls (+ internal calls) = 15 total
Unique memo states:      (3 + 1) × (2 × 9 + 1) = 4 × 19 = 76 maximum states
Actual states visited:   Much fewer than 76 (not all sums are reachable)
```

Wait — 76 is MORE than 15? For this tiny example, yes! Memoization has overhead for small inputs. The power of memoization shows for **larger inputs**:

```
stones = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]  (20 ones)

Brute force calls:       2^20 = 1,048,576 calls 😱
Unique memo states:      21 × 41 = 861 maximum states ← HUGE savings!
```

With 20 stones of value 1, brute force makes over **1 million calls**, but memoization only computes at most **861 unique states**. That's 1000x fewer!

**Step 7: Why so many repeated states in brute force?**

With `stones = [1, 1, 1, 1, ...]`, many different paths lead to the **same sum**:

```
At index 2:
  +1, +1 → currentSum = 2
  +1, −1 → currentSum = 0
  −1, +1 → currentSum = 0    ← SAME as above!
  −1, −1 → currentSum = −2
```

Paths `(+1,−1)` and `(−1,+1)` both arrive at `(i=2, cs=0)`. Brute force recomputes the subtree from both. Memoization computes it once, returns the cached result for the second.

The more stones you have, the more paths overlap → the more memoization saves.

> **Space complexity** is also **O(n × totalSum)** because the memo stores at most that many entries, plus O(n) recursion stack depth.

---

## Dry Run (Top-Down DP): `stones = [2, 7, 4, 1, 8, 1]`

Expected answer: **1**

**Starting state:** `memo = {}` (empty map)

> We trace every call. `i` = index, `cs` = currentSum.
> When a memo hit occurs, we mark it with 🎯.
> The key insight: once a state is computed, any repeat is **instant**.

---

### 🟢 CALL 1: `solve(i=0, cs=0)`

- Key = `"0,0"` → **Not in memo** ❌
- stones[0] = 2
- **ADD:** solve(i=1, cs=2)
- **SUB:** solve(i=1, cs=-2)
- Need to compute both...

---

### 🟢 CALL 2: `solve(i=1, cs=2)` (from CALL 1 → ADD)

- Key = `"1,2"` → **Not in memo** ❌
- stones[1] = 7
- **ADD:** solve(i=2, cs=9)
- **SUB:** solve(i=2, cs=-5)

---

### 🟢 CALL 3: `solve(i=2, cs=9)` (from CALL 2 → ADD)

- Key = `"2,9"` → **Not in memo** ❌
- stones[2] = 4
- **ADD:** solve(i=3, cs=13)
- **SUB:** solve(i=3, cs=5)

---

### 🟢 CALL 4: `solve(i=3, cs=13)` (from CALL 3 → ADD)

- Key = `"3,13"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=14)
- **SUB:** solve(i=4, cs=12)

---

### 🟢 CALL 5: `solve(i=4, cs=14)` (from CALL 4 → ADD)

- Key = `"4,14"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=22)
- **SUB:** solve(i=5, cs=6)

---

### 🟢 CALL 6: `solve(i=5, cs=22)` (from CALL 5 → ADD)

- Key = `"5,22"` → **Not in memo** ❌
- stones[5] = 1
- **ADD:** solve(i=6, cs=23) → BASE CASE → |23| = 23
- **SUB:** solve(i=6, cs=21) → BASE CASE → |21| = 21
- result = min(23, 21) = **21**
- **Save:** memo[`"5,22"`] = 21
- return **21**

---

### 🟢 CALL 7: `solve(i=5, cs=6)` (from CALL 5 → SUB)

- Key = `"5,6"` → **Not in memo** ❌
- stones[5] = 1
- **ADD:** solve(i=6, cs=7) → BASE CASE → |7| = 7
- **SUB:** solve(i=6, cs=5) → BASE CASE → |5| = 5
- result = min(7, 5) = **5**
- **Save:** memo[`"5,6"`] = 5
- return **5**

---

### ⬆️ Back to CALL 5: `solve(i=4, cs=14)`

- add = 21 (from CALL 6)
- sub = 5 (from CALL 7)
- result = min(21, 5) = **5**
- **Save:** memo[`"4,14"`] = 5
- return **5**

---

### 🟢 CALL 8: `solve(i=4, cs=12)` (from CALL 4 → SUB)

- Key = `"4,12"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=20)
- **SUB:** solve(i=5, cs=4)

---

### 🟢 CALL 9: `solve(i=5, cs=20)` (from CALL 8 → ADD)

- Key = `"5,20"` → **Not in memo** ❌
- **ADD:** i=6, cs=21 → |21| = 21
- **SUB:** i=6, cs=19 → |19| = 19
- result = min(21, 19) = **19**
- **Save:** memo[`"5,20"`] = 19
- return **19**

---

### 🟢 CALL 10: `solve(i=5, cs=4)` (from CALL 8 → SUB)

- Key = `"5,4"` → **Not in memo** ❌
- **ADD:** i=6, cs=5 → |5| = 5
- **SUB:** i=6, cs=3 → |3| = 3
- result = min(5, 3) = **3**
- **Save:** memo[`"5,4"`] = 3
- return **3**

---

### ⬆️ Back to CALL 8: `solve(i=4, cs=12)`

- add = 19, sub = 3
- result = min(19, 3) = **3**
- **Save:** memo[`"4,12"`] = 3
- return **3**

---

### ⬆️ Back to CALL 4: `solve(i=3, cs=13)`

- add = 5 (from CALL 5), sub = 3 (from CALL 8)
- result = min(5, 3) = **3**
- **Save:** memo[`"3,13"`] = 3
- return **3**

---

### 🟢 CALL 11: `solve(i=3, cs=5)` (from CALL 3 → SUB)

- Key = `"3,5"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=6)
- **SUB:** solve(i=4, cs=4)

---

### 🟢 CALL 12: `solve(i=4, cs=6)` (from CALL 11 → ADD)

- Key = `"4,6"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=14)
- **SUB:** solve(i=5, cs=-2)

---

### 🟢 CALL 13: `solve(i=5, cs=14)` (from CALL 12 → ADD)

- Key = `"5,14"` → **Not in memo** ❌
- **ADD:** i=6, cs=15 → |15| = 15
- **SUB:** i=6, cs=13 → |13| = 13
- result = min(15, 13) = **13**
- **Save:** memo[`"5,14"`] = 13
- return **13**

---

### 🟢 CALL 14: `solve(i=5, cs=-2)` (from CALL 12 → SUB)

- Key = `"5,-2"` → **Not in memo** ❌
- **ADD:** i=6, cs=-1 → |−1| = 1  ⭐
- **SUB:** i=6, cs=-3 → |−3| = 3
- result = min(1, 3) = **1**
- **Save:** memo[`"5,-2"`] = 1
- return **1**

---

### ⬆️ Back to CALL 12: `solve(i=4, cs=6)`

- add = 13, sub = **1** ⭐
- result = min(13, 1) = **1**
- **Save:** memo[`"4,6"`] = 1
- return **1**

---

### 🟢 CALL 15: `solve(i=4, cs=4)` (from CALL 11 → SUB)

- Key = `"4,4"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=12)
- **SUB:** solve(i=5, cs=-4)

---

### 🟢 CALL 16: `solve(i=5, cs=12)` (from CALL 15 → ADD)

- Key = `"5,12"` → **Not in memo** ❌
- **ADD:** i=6, cs=13 → |13| = 13
- **SUB:** i=6, cs=11 → |11| = 11
- result = min(13, 11) = **11**
- **Save:** memo[`"5,12"`] = 11
- return **11**

---

### 🟢 CALL 17: `solve(i=5, cs=-4)` (from CALL 15 → SUB)

- Key = `"5,-4"` → **Not in memo** ❌
- **ADD:** i=6, cs=-3 → |−3| = 3
- **SUB:** i=6, cs=-5 → |−5| = 5
- result = min(3, 5) = **3**
- **Save:** memo[`"5,-4"`] = 3
- return **3**

---

### ⬆️ Back to CALL 15: `solve(i=4, cs=4)`

- add = 11, sub = 3
- result = min(11, 3) = **3**
- **Save:** memo[`"4,4"`] = 3
- return **3**

---

### ⬆️ Back to CALL 11: `solve(i=3, cs=5)`

- add = 1 (from CALL 12), sub = 3 (from CALL 15)
- result = min(1, 3) = **1**
- **Save:** memo[`"3,5"`] = 1
- return **1**

---

### ⬆️ Back to CALL 3: `solve(i=2, cs=9)`

- add = 3 (from CALL 4), sub = 1 (from CALL 11)
- result = min(3, 1) = **1**
- **Save:** memo[`"2,9"`] = 1
- return **1**

---

### 🟢 CALL 18: `solve(i=2, cs=-5)` (from CALL 2 → SUB)

- Key = `"2,-5"` → **Not in memo** ❌
- stones[2] = 4
- **ADD:** solve(i=3, cs=-1)
- **SUB:** solve(i=3, cs=-9)

---

### 🟢 CALL 19: `solve(i=3, cs=-1)` (from CALL 18 → ADD)

- Key = `"3,-1"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=0)
- **SUB:** solve(i=4, cs=-2)

---

### 🟢 CALL 20: `solve(i=4, cs=0)` (from CALL 19 → ADD)

- Key = `"4,0"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=8)
- **SUB:** solve(i=5, cs=-8)

---

### 🟢 CALL 21: `solve(i=5, cs=8)` (from CALL 20 → ADD)

- Key = `"5,8"` → **Not in memo** ❌
- **ADD:** i=6, cs=9 → |9| = 9
- **SUB:** i=6, cs=7 → |7| = 7
- result = min(9, 7) = **7**
- **Save:** memo[`"5,8"`] = 7
- return **7**

---

### 🟢 CALL 22: `solve(i=5, cs=-8)` (from CALL 20 → SUB)

- Key = `"5,-8"` → **Not in memo** ❌
- **ADD:** i=6, cs=-7 → |−7| = 7
- **SUB:** i=6, cs=-9 → |−9| = 9
- result = min(7, 9) = **7**
- **Save:** memo[`"5,-8"`] = 7
- return **7**

---

### ⬆️ Back to CALL 20: `solve(i=4, cs=0)`

- add = 7, sub = 7
- result = min(7, 7) = **7**
- **Save:** memo[`"4,0"`] = 7
- return **7**

---

### 🟢 CALL 23: `solve(i=4, cs=-2)` (from CALL 19 → SUB)

- Key = `"4,-2"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=6) → 🎯 **MEMO HIT!** memo[`"5,6"`] = **5** (from CALL 7!)
- **SUB:** solve(i=5, cs=-10)

> **💡 First memo hit!** `solve(i=5, cs=6)` was already computed in CALL 7 with result 5. We skip the entire subtree!

---

### 🟢 CALL 24: `solve(i=5, cs=-10)` (from CALL 23 → SUB)

- Key = `"5,-10"` → **Not in memo** ❌
- **ADD:** i=6, cs=-9 → |−9| = 9
- **SUB:** i=6, cs=-11 → |−11| = 11
- result = min(9, 11) = **9**
- **Save:** memo[`"5,-10"`] = 9
- return **9**

---

### ⬆️ Back to CALL 23: `solve(i=4, cs=-2)`

- add = 5 (🎯 memo hit), sub = 9
- result = min(5, 9) = **5**
- **Save:** memo[`"4,-2"`] = 5
- return **5**

---

### ⬆️ Back to CALL 19: `solve(i=3, cs=-1)`

- add = 7 (CALL 20), sub = 5 (CALL 23)
- result = min(7, 5) = **5**
- **Save:** memo[`"3,-1"`] = 5
- return **5**

---

### 🟢 CALL 25: `solve(i=3, cs=-9)` (from CALL 18 → SUB)

- Key = `"3,-9"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=-8)
- **SUB:** solve(i=4, cs=-10)

---

### 🟢 CALL 26: `solve(i=4, cs=-8)` (from CALL 25 → ADD)

- Key = `"4,-8"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=0)
- **SUB:** solve(i=5, cs=-16)

---

### 🟢 CALL 27: `solve(i=5, cs=0)` (from CALL 26 → ADD)

- Key = `"5,0"` → **Not in memo** ❌
- **ADD:** i=6, cs=1 → |1| = 1  ⭐
- **SUB:** i=6, cs=-1 → |−1| = 1  ⭐
- result = min(1, 1) = **1**
- **Save:** memo[`"5,0"`] = 1
- return **1**

---

### 🟢 CALL 28: `solve(i=5, cs=-16)` (from CALL 26 → SUB)

- Key = `"5,-16"` → **Not in memo** ❌
- **ADD:** i=6, cs=-15 → |−15| = 15
- **SUB:** i=6, cs=-17 → |−17| = 17
- result = min(15, 17) = **15**
- **Save:** memo[`"5,-16"`] = 15
- return **15**

---

### ⬆️ Back to CALL 26: `solve(i=4, cs=-8)`

- add = 1, sub = 15
- result = min(1, 15) = **1**
- **Save:** memo[`"4,-8"`] = 1
- return **1**

---

### 🟢 CALL 29: `solve(i=4, cs=-10)` (from CALL 25 → SUB)

- Key = `"4,-10"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=-2) → 🎯 **MEMO HIT!** memo[`"5,-2"`] = **1** (from CALL 14!)
- **SUB:** solve(i=5, cs=-18)

> **💡 Another memo hit!** `solve(i=5, cs=-2)` was computed in CALL 14 with result 1.

---

### 🟢 CALL 30: `solve(i=5, cs=-18)` (from CALL 29 → SUB)

- Key = `"5,-18"` → **Not in memo** ❌
- **ADD:** i=6, cs=-17 → |−17| = 17
- **SUB:** i=6, cs=-19 → |−19| = 19
- result = min(17, 19) = **17**
- **Save:** memo[`"5,-18"`] = 17
- return **17**

---

### ⬆️ Back to CALL 29: `solve(i=4, cs=-10)`

- add = 1 (🎯 memo hit), sub = 17
- result = min(1, 17) = **1**
- **Save:** memo[`"4,-10"`] = 1
- return **1**

---

### ⬆️ Back to CALL 25: `solve(i=3, cs=-9)`

- add = 1 (CALL 26), sub = 1 (CALL 29)
- result = min(1, 1) = **1**
- **Save:** memo[`"3,-9"`] = 1
- return **1**

---

### ⬆️ Back to CALL 18: `solve(i=2, cs=-5)`

- add = 5 (CALL 19), sub = 1 (CALL 25)
- result = min(5, 1) = **1**
- **Save:** memo[`"2,-5"`] = 1
- return **1**

---

### ⬆️ Back to CALL 2: `solve(i=1, cs=2)`

- add = 1 (CALL 3), sub = 1 (CALL 18)
- result = min(1, 1) = **1**
- **Save:** memo[`"1,2"`] = 1
- return **1**

---

### 🟢 CALL 31: `solve(i=1, cs=-2)` (from CALL 1 → SUB)

- Key = `"1,-2"` → **Not in memo** ❌
- stones[1] = 7
- **ADD:** solve(i=2, cs=5)
- **SUB:** solve(i=2, cs=-9)

---

### 🟢 CALL 32: `solve(i=2, cs=5)` (from CALL 31 → ADD)

- Key = `"2,5"` → **Not in memo** ❌
- stones[2] = 4
- **ADD:** solve(i=3, cs=9)
- **SUB:** solve(i=3, cs=1)

---

### 🟢 CALL 33: `solve(i=3, cs=9)` (from CALL 32 → ADD)

- Key = `"3,9"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=10)
- **SUB:** solve(i=4, cs=8)

---

### 🟢 CALL 34: `solve(i=4, cs=10)` (from CALL 33 → ADD)

- Key = `"4,10"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=18)
- **SUB:** solve(i=5, cs=2)

---

### 🟢 CALL 35: `solve(i=5, cs=18)` (from CALL 34 → ADD)

- Key = `"5,18"` → **Not in memo** ❌
- **ADD:** i=6, cs=19 → |19| = 19
- **SUB:** i=6, cs=17 → |17| = 17
- result = min(19, 17) = **17**
- **Save:** memo[`"5,18"`] = 17
- return **17**

---

### 🟢 CALL 36: `solve(i=5, cs=2)` (from CALL 34 → SUB)

- Key = `"5,2"` → **Not in memo** ❌
- **ADD:** i=6, cs=3 → |3| = 3
- **SUB:** i=6, cs=1 → |1| = 1  ⭐
- result = min(3, 1) = **1**
- **Save:** memo[`"5,2"`] = 1
- return **1**

---

### ⬆️ Back to CALL 34: `solve(i=4, cs=10)`

- add = 17, sub = 1
- result = min(17, 1) = **1**
- **Save:** memo[`"4,10"`] = 1
- return **1**

---

### 🟢 CALL 37: `solve(i=4, cs=8)` (from CALL 33 → SUB)

- Key = `"4,8"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=16)
- **SUB:** solve(i=5, cs=0) → 🎯 **MEMO HIT!** memo[`"5,0"`] = **1** (from CALL 27!)

---

### 🟢 CALL 38: `solve(i=5, cs=16)` (from CALL 37 → ADD)

- Key = `"5,16"` → **Not in memo** ❌
- **ADD:** i=6, cs=17 → |17| = 17
- **SUB:** i=6, cs=15 → |15| = 15
- result = min(17, 15) = **15**
- **Save:** memo[`"5,16"`] = 15
- return **15**

---

### ⬆️ Back to CALL 37: `solve(i=4, cs=8)`

- add = 15, sub = 1 (🎯 memo hit)
- result = min(15, 1) = **1**
- **Save:** memo[`"4,8"`] = 1
- return **1**

---

### ⬆️ Back to CALL 33: `solve(i=3, cs=9)`

- add = 1 (CALL 34), sub = 1 (CALL 37)
- result = min(1, 1) = **1**
- **Save:** memo[`"3,9"`] = 1
- return **1**

---

### 🟢 CALL 39: `solve(i=3, cs=1)` (from CALL 32 → SUB)

- Key = `"3,1"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=2)
- **SUB:** solve(i=4, cs=0) → 🎯 **MEMO HIT!** memo[`"4,0"`] = **7** (from CALL 20!)

---

### 🟢 CALL 40: `solve(i=4, cs=2)` (from CALL 39 → ADD)

- Key = `"4,2"` → **Not in memo** ❌
- stones[4] = 8
- **ADD:** solve(i=5, cs=10)
- **SUB:** solve(i=5, cs=-6)

---

### 🟢 CALL 41: `solve(i=5, cs=10)` (from CALL 40 → ADD)

- Key = `"5,10"` → **Not in memo** ❌
- **ADD:** i=6, cs=11 → |11| = 11
- **SUB:** i=6, cs=9 → |9| = 9
- result = min(11, 9) = **9**
- **Save:** memo[`"5,10"`] = 9
- return **9**

---

### 🟢 CALL 42: `solve(i=5, cs=-6)` (from CALL 40 → SUB)

- Key = `"5,-6"` → **Not in memo** ❌
- **ADD:** i=6, cs=-5 → |−5| = 5
- **SUB:** i=6, cs=-7 → |−7| = 7
- result = min(5, 7) = **5**
- **Save:** memo[`"5,-6"`] = 5
- return **5**

---

### ⬆️ Back to CALL 40: `solve(i=4, cs=2)`

- add = 9, sub = 5
- result = min(9, 5) = **5**
- **Save:** memo[`"4,2"`] = 5
- return **5**

---

### ⬆️ Back to CALL 39: `solve(i=3, cs=1)`

- add = 5 (CALL 40), sub = 7 (🎯 memo hit from CALL 20)
- result = min(5, 7) = **5**
- **Save:** memo[`"3,1"`] = 5
- return **5**

---

### ⬆️ Back to CALL 32: `solve(i=2, cs=5)`

- add = 1 (CALL 33), sub = 5 (CALL 39)
- result = min(1, 5) = **1**
- **Save:** memo[`"2,5"`] = 1
- return **1**

---

### 🟢 CALL 43: `solve(i=2, cs=-9)` (from CALL 31 → SUB)

- Key = `"2,-9"` → **Not in memo** ❌
- stones[2] = 4
- **ADD:** solve(i=3, cs=-5)
- **SUB:** solve(i=3, cs=-13)

---

### 🟢 CALL 44: `solve(i=3, cs=-5)` (from CALL 43 → ADD)

- Key = `"3,-5"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=-4) → new
- **SUB:** solve(i=4, cs=-6) → new

(Continuing computation... both subtrees evaluate similarly)

- solve(i=4, cs=-4): ADD→solve(5,4)→🎯 memo[`"5,4"`]=**3**, SUB→solve(5,-12)→🎯 memo[`"5,12"`]... wait, key is `"5,-12"` not `"5,12"` → **Not in memo**, compute: min(|−11|, |−13|) = min(11,13) = **11**. Save memo[`"5,-12"`]=11. Result = min(3, 11) = **3**. Save memo[`"4,-4"`]=3.

- solve(i=4, cs=-6): ADD→solve(5,2)→🎯 memo[`"5,2"`]=**1**, SUB→solve(5,-14)→🎯 memo[`"5,14"`]... key is `"5,-14"` → **Not in memo**, compute: min(|−13|, |−15|) = min(13,15) = **13**. Save memo[`"5,-14"`]=13. Result = min(1, 13) = **1**. Save memo[`"4,-6"`]=1.

- result = min(3, 1) = **1**
- **Save:** memo[`"3,-5"`] = 1
- return **1**

---

### 🟢 CALL 45: `solve(i=3, cs=-13)` (from CALL 43 → SUB)

- Key = `"3,-13"` → **Not in memo** ❌
- stones[3] = 1
- **ADD:** solve(i=4, cs=-12)
- **SUB:** solve(i=4, cs=-14)

- solve(i=4, cs=-12): ADD→solve(5,-4)→🎯 memo[`"5,-4"`]=**3**, SUB→solve(5,-20)→🎯 memo[`"5,20"`]... key is `"5,-20"` → **Not in memo**, compute: min(|−19|, |−21|) = min(19,21) = **19**. Save memo[`"5,-20"`]=19. Result = min(3, 19) = **3**. Save memo[`"4,-12"`]=3.

- solve(i=4, cs=-14): ADD→solve(5,-6)→🎯 memo[`"5,-6"`]=**5**, SUB→solve(5,-22)→compute: min(|−21|, |−23|) = 21. Save memo[`"5,-22"`]=21. Result = min(5, 21) = **5**. Save memo[`"4,-14"`]=5.

- result = min(3, 5) = **3**
- **Save:** memo[`"3,-13"`] = 3
- return **3**

---

### ⬆️ Back to CALL 43: `solve(i=2, cs=-9)`

- add = 1 (CALL 44), sub = 3 (CALL 45)
- result = min(1, 3) = **1**
- **Save:** memo[`"2,-9"`] = 1
- return **1**

---

### ⬆️ Back to CALL 31: `solve(i=1, cs=-2)`

- add = 1 (CALL 32), sub = 1 (CALL 43)
- result = min(1, 1) = **1**
- **Save:** memo[`"1,-2"`] = 1
- return **1**

---

### ⬆️ Back to CALL 1: `solve(i=0, cs=0)`

- add = 1 (CALL 2), sub = 1 (CALL 31)
- result = min(1, 1) = **1**
- **Save:** memo[`"0,0"`] = 1
- return **1** ✅

### Final Memo State (key states)

| Key | Value | Meaning |
|-----|-------|---------|
| `"5,22"` | 21 | From cs=22, best last-stone is 21 |
| `"5,6"` | 5 | From cs=6, best last-stone is 5 |
| `"5,-2"` | 1 | From cs=−2, best last-stone is 1 ⭐ |
| `"5,0"` | 1 | From cs=0, best last-stone is 1 ⭐ |
| `"5,2"` | 1 | From cs=2, best last-stone is 1 ⭐ |
| `"4,6"` | 1 | Found via cs=6 → −8 → cs=−2 → 1 |
| `"0,0"` | 1 | **Final answer** |

> **💡 Memo hits saved work:** States like `"5,6"`, `"5,-2"`, `"5,0"`, `"5,2"`, `"5,4"` were reused, each saving a subtree of 2 recursive calls. With larger inputs, this savings becomes exponential → polynomial.

**Answer = 1** ✅

---

## Dry Run (Top-Down DP): `stones = [31, 26, 33, 21, 40]`

Expected answer: **5**

**Starting state:** `memo = {}`, `totalSum = 31 + 26 + 33 + 21 + 40 = 151`

> For this example, instead of tracing every single call (there are many), we'll trace the **key path** that leads to the answer, showing memo hits along the way.

---

### 🟢 CALL 1: `solve(i=0, cs=0)`

- Key = `"0,0"` → Not in memo
- stones[0] = 31
- **ADD:** solve(i=1, cs=31)
- **SUB:** solve(i=1, cs=-31)

---

### Tracing the ADD branch: `solve(i=1, cs=31)`

```
solve(i=1, cs=31)                              ← stones[1]=26
  ├── ADD → solve(i=2, cs=57)                  ← stones[2]=33
  │     ├── ADD → solve(i=3, cs=90)            ← stones[3]=21
  │     │     ├── ADD → solve(i=4, cs=111)     ← stones[4]=40
  │     │     │     ├── +40 → i=5, cs=151 → |151| = 151
  │     │     │     └── −40 → i=5, cs=71  → |71|  = 71
  │     │     │     result = min(151, 71) = 71
  │     │     │     Save memo["4,111"] = 71
  │     │     └── SUB → solve(i=4, cs=69)
  │     │           ├── +40 → i=5, cs=109 → |109| = 109
  │     │           └── −40 → i=5, cs=29  → |29|  = 29
  │     │           result = min(109, 29) = 29
  │     │           Save memo["4,69"] = 29
  │     │     result = min(71, 29) = 29
  │     │     Save memo["3,90"] = 29
  │     └── SUB → solve(i=3, cs=24)
  │           ├── ADD → solve(i=4, cs=45)
  │           │     ├── +40 → i=5, cs=85 → |85| = 85
  │           │     └── −40 → i=5, cs=5  → |5|  = 5  ⭐ Found target!
  │           │     result = min(85, 5) = 5
  │           │     Save memo["4,45"] = 5
  │           └── SUB → solve(i=4, cs=3)
  │                 ├── +40 → i=5, cs=43 → |43| = 43
  │                 └── −40 → i=5, cs=-37 → |−37| = 37
  │                 result = min(43, 37) = 37
  │                 Save memo["4,3"] = 37
  │           result = min(5, 37) = 5
  │           Save memo["3,24"] = 5
  │     result = min(29, 5) = 5
  │     Save memo["2,57"] = 5
  └── SUB → solve(i=2, cs=5)
        ├── ADD → solve(i=3, cs=38)
        │     ├── ADD → solve(i=4, cs=59)
        │     │     ├── +40 → |99| = 99
        │     │     └── −40 → |19| = 19
        │     │     result = 19. Save memo["4,59"] = 19
        │     └── SUB → solve(i=4, cs=17)
        │           ├── +40 → |57| = 57
        │           └── −40 → |−23| = 23
        │           result = 23. Save memo["4,17"] = 23
        │     result = min(19, 23) = 19
        │     Save memo["3,38"] = 19
        └── SUB → solve(i=3, cs=-28)
              ├── ADD → solve(i=4, cs=-7)
              │     ├── +40 → |33| = 33
              │     └── −40 → |−47| = 47
              │     result = 33. Save memo["4,-7"] = 33
              └── SUB → solve(i=4, cs=-49)
                    ├── +40 → |−9| = 9
                    └── −40 → |−89| = 89
                    result = 9. Save memo["4,-49"] = 9
              result = min(33, 9) = 9
              Save memo["3,-28"] = 9
        result = min(19, 9) = 9
        Save memo["2,5"] = 9
  result = min(5, 9) = 5
  Save memo["1,31"] = 5
```

---

### Tracing the SUB branch: `solve(i=1, cs=-31)`

```
solve(i=1, cs=-31)                              ← stones[1]=26
  ├── ADD → solve(i=2, cs=-5)
  │     ├── ADD → solve(i=3, cs=28)
  │     │     ├── ADD → solve(i=4, cs=49)
  │     │     │     ├── +40 → |89| = 89
  │     │     │     └── −40 → |9| = 9
  │     │     │     result = 9. Save memo["4,49"] = 9
  │     │     └── SUB → solve(i=4, cs=7)
  │     │           ├── +40 → |47| = 47
  │     │           └── −40 → |−33| = 33
  │     │           result = 33. Save memo["4,7"] = 33
  │     │     result = min(9, 33) = 9
  │     │     Save memo["3,28"] = 9
  │     └── SUB → solve(i=3, cs=-38)
  │           ├── ADD → solve(i=4, cs=-17)
  │           │     ├── +40 → |23| = 23
  │           │     └── −40 → |−57| = 57
  │           │     result = 23. Save memo["4,-17"] = 23
  │           └── SUB → solve(i=4, cs=-59)
  │                 ├── +40 → |−19| = 19
  │                 └── −40 → |−99| = 99
  │                 result = 19. Save memo["4,-59"] = 19
  │           result = min(23, 19) = 19
  │           Save memo["3,-38"] = 19
  │     result = min(9, 19) = 9
  │     Save memo["2,-5"] = 9
  └── SUB → solve(i=2, cs=-57)
        ├── ADD → solve(i=3, cs=-24)
        │     ├── ADD → solve(i=4, cs=-3)
        │     │     ├── +40 → |37| = 37
        │     │     └── −40 → |−43| = 43
        │     │     result = 37. Save memo["4,-3"] = 37
        │     └── SUB → solve(i=4, cs=-45)
        │           ├── +40 → |−5| = 5  ⭐ Found target again!
        │           └── −40 → |−85| = 85
        │           result = 5. Save memo["4,-45"] = 5
        │     result = min(37, 5) = 5
        │     Save memo["3,-24"] = 5
        └── SUB → solve(i=3, cs=-90)
              ├── ADD → solve(i=4, cs=-69)
              │     ├── +40 → |−29| = 29
              │     └── −40 → |−109| = 109
              │     result = 29. Save memo["4,-69"] = 29
              └── SUB → solve(i=4, cs=-111)
                    ├── +40 → |−71| = 71
                    └── −40 → |−151| = 151
                    result = 71. Save memo["4,-111"] = 71
              result = min(29, 71) = 29
              Save memo["3,-90"] = 29
        result = min(5, 29) = 5
        Save memo["2,-57"] = 5
  result = min(9, 5) = 5
  Save memo["1,-31"] = 5
```

---

### ⬆️ Final: Back to CALL 1: `solve(i=0, cs=0)`

- add = 5 (from `solve(i=1, cs=31)`)
- sub = 5 (from `solve(i=1, cs=-31)`)
- result = min(5, 5) = **5**
- **Save:** memo[`"0,0"`] = 5
- return **5** ✅

> **💡 Observation:** The answer 5 comes from paths like:
> - `+31, +26, −33, +21, −40` → sum = 31 + 26 − 33 + 21 − 40 = **5**, |5| = 5
> - Group A = {31, 26, 21} (sum = 78), Group B = {33, 40} (sum = 73), |78 − 73| = **5**

> **💡 Symmetry:** Notice that `solve(i=1, cs=31)` and `solve(i=1, cs=-31)` both return 5. This is because flipping all signs gives the same absolute result. In a production implementation, we could exploit this by noting `|+x| = |−x|`, but the memo already handles the redundancy efficiently.

**Answer = 5** ✅

---

## Summary

| Approach | Time | Space | Key Idea |
|----------|------|-------|----------|
| **Brute Force** | O(2^n) | O(n) | Try all +/− assignments, return min \|sum\| |
| **Top-Down DP** | O(n × totalSum) | O(n × totalSum) | Same recursion + memo on `(index, currentSum)` |

**Core insight:** Smashing stones is equivalent to assigning `+` or `−` signs to each stone. The minimum last stone weight = minimum `|S1 − S2|` where `S1 + S2 = totalSum`. This reduces to finding a subset sum closest to `totalSum / 2` — a classic **0/1 Knapsack** variant.
