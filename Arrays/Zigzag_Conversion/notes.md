### LeetCode:6 [Zigzag Conversion](https://leetcode.com/problems/zigzag-conversion/description/)

---

### Problem Statement

The string `"PAYPALISHIRING"` is written in a zigzag pattern on a given number of rows like this:

```
P   A   H   N
A P L S I I G
Y   I   R
```

And then read line by line: `"PAHNAPLSIIGYIR"`.

Write the code that will take a string and make this conversion given a number of rows.

`string convert(string s, int numRows);`

**Constraints:**
- `1 <= s.length <= 1000`
- `1 <= numRows <= 1000`
- `s` consists of English letters (upper-case and lower-case), `','`, and `'.'`

**Examples:**

- **Example 1:** `s = "PAYPALISHIRING"`, `numRows = 3` → Output: `"PAHNAPLSIIGYIR"`
- **Example 2:** `s = "PAYPALISHIRING"`, `numRows = 4` → Output: `"PINALSIGYAHRPI"`
- **Example 3:** `s = "A"`, `numRows = 1` → Output: `"A"`

---

### Understanding the Problem

Imagine writing a message on a piece of paper, but instead of writing left-to-right in a straight line, you write in a **zigzag** (or "Z-shape") pattern:

1. You start at the **top row** and move **downward**, placing one character per row.
2. When you hit the **bottom row**, you change direction and move **diagonally upward**.
3. When you hit the **top row** again, you change direction and move **downward** again.
4. Repeat until all characters are placed.

Finally, you read the characters **row by row** (top to bottom) to get the final string.

#### Example 1: `s = "PAYPALISHIRING"`, `numRows = 3`

Let's place each character:

```
Row 0:  P       A       H       N
Row 1:  A   P   L   S   I   I   G
Row 2:  Y       I       R
```

Reading row by row: `P A H N` + `A P L S I I G` + `Y I R` = `"PAHNAPLSIIGYIR"` ✅

#### Example 2: `s = "PAYPALISHIRING"`, `numRows = 4`

```
Row 0:  P           I           N
Row 1:  A       L   S       I   G
Row 2:  Y   A       H   R
Row 3:  P           I
```

Reading row by row: `P I N` + `A L S I G` + `Y A H R` + `P I` = `"PINALSIGYAHRPI"` ✅

#### Example 3: `s = "A"`, `numRows = 1`

```
Row 0:  A
```

Only one row, so the output is just `"A"` ✅

---

### Building Intuition Using an Example

Let's work through `s = "PAYPALISHIRING"`, `numRows = 4` step by step.

**How does the zigzag work?**

Think of a ball bouncing between the top and bottom of a set of rows:

```
Direction:  ↓  ↓  ↓  ↑  ↑  ↑  ↓  ↓  ↓  ↑  ↑  ↑  ↓  ↓
Character:  P  A  Y  P  A  L  I  S  H  I  R  I  N  G
Row:        0  1  2  3  2  1  0  1  2  3  2  1  0  1
```

The ball starts at row 0, moves down to row 3 (since numRows = 4), then bounces back up to row 0, then back down again, and so on.

**Now group the characters by their row:**

| Row | Characters (in order) | Combined |
|-----|-----------------------|----------|
| 0 | P, I, N | `PIN` |
| 1 | A, L, S, I, G | `ALSIG` |
| 2 | Y, A, H, R | `YAHR` |
| 3 | P, I | `PI` |

**Final answer** = Row0 + Row1 + Row2 + Row3 = `"PINALSIGYAHRPI"` ✅

**The Core Idea:** We don't need to build a 2D grid. We just need to figure out **which row each character belongs to**, then collect all characters from row 0, then row 1, then row 2, etc.

---

## Brute Force Approach — Simulate Row Assignment

### Algorithm

The most straightforward approach is to **simulate the zigzag** by tracking which row each character goes to:

1. **Edge case:** If `numRows === 1` or `numRows >= s.length`, return `s` as-is (no zigzag needed).
2. Create an array of empty strings, one per row: `rows = ["", "", "", ...]` (size = `numRows`).
3. Walk through each character in `s`:
   - Place it into the current row's string.
   - If we're at the top row (row 0) or the bottom row (row `numRows - 1`), **reverse direction**.
   - Move to the next row (either down or up depending on direction).
4. Concatenate all row strings together and return the result.

**Why is this brute force?** While this approach is actually O(n) in time, it uses **O(n) extra space** to store all the row strings. We can do better by directly computing which characters go where using math, without storing intermediate row strings.

### Full Solution Code

```js
var convert = function (s, numRows) {
    if (numRows === 1 || numRows >= s.length) return s;

    let rows = new Array(numRows).fill("");
    let currentRow = 0;
    let goingDown = false;

    for (let i = 0; i < s.length; i++) {
        rows[currentRow] += s[i];

        if (currentRow === 0 || currentRow === numRows - 1) {
            goingDown = !goingDown;
        }

        currentRow += goingDown ? 1 : -1;
    }

    return rows.join("");
};
```

### Line-by-Line Code Explanation

```js
var convert = function (s, numRows) {
```
- We define the function `convert` that takes a string `s` and an integer `numRows`.

---

```js
    if (numRows === 1 || numRows >= s.length) return s;
```
- **Edge cases:**
  - If `numRows === 1`, there's no zigzag — all characters stay in one row. Return as-is.
  - If `numRows >= s.length`, each character gets its own row and the zigzag never bounces back, so the order doesn't change. Return as-is.

---

```js
    let rows = new Array(numRows).fill("");
```
- We create an array of `numRows` empty strings. Each string will collect the characters that belong to that row.
- Example for `numRows = 4`: `rows = ["", "", "", ""]`

---

```js
    let currentRow = 0;
```
- We start placing characters at row `0` (the top).

---

```js
    let goingDown = false;
```
- This boolean tracks our direction. We initialize it to `false` because on the very first character (row 0), we'll hit the `currentRow === 0` check and flip it to `true`. So effectively, we start going downward.

---

```js
    for (let i = 0; i < s.length; i++) {
```
- We loop through every character in the string.

---

```js
        rows[currentRow] += s[i];
```
- We append the current character to the string for `currentRow`. This is like placing the character into that row of the zigzag.

---

```js
        if (currentRow === 0 || currentRow === numRows - 1) {
            goingDown = !goingDown;
        }
```
- **Bounce check:** If we've reached the top row (`0`) or the bottom row (`numRows - 1`), we reverse direction.
  - At row 0: switch from going up to going **down** (`goingDown = true`).
  - At bottom row: switch from going down to going **up** (`goingDown = false`).

---

```js
        currentRow += goingDown ? 1 : -1;
```
- Move to the next row:
  - If going down, increment `currentRow` by `1` (move to row below).
  - If going up, decrement `currentRow` by `1` (move to row above).

---

```js
    }

    return rows.join("");
};
```
- After processing all characters, we join all the row strings together (row 0 + row 1 + row 2 + ...) and return the result.

---

### Dry Run — Brute Force

---

#### Example 1: `s = "PAYPALISHIRING"`, `numRows = 3`

**Initial State:** `rows = ["", "", ""]`, `currentRow = 0`, `goingDown = false`

| i | s[i] | currentRow | Bounce? | goingDown (after) | rows[currentRow] after append | currentRow (next) |
|---|------|-----------|---------|-------------------|-------------------------------|-------------------|
| 0 | P | 0 | Yes (row 0) | **true** | `"P"` | 1 |
| 1 | A | 1 | No | true | `"A"` | 2 |
| 2 | Y | 2 | Yes (row 2) | **false** | `"Y"` | 1 |
| 3 | P | 1 | No | false | `"AP"` | 0 |
| 4 | A | 0 | Yes (row 0) | **true** | `"PA"` | 1 |
| 5 | L | 1 | No | true | `"APL"` | 2 |
| 6 | I | 2 | Yes (row 2) | **false** | `"YI"` | 1 |
| 7 | S | 1 | No | false | `"APLS"` | 0 |
| 8 | H | 0 | Yes (row 0) | **true** | `"PAH"` | 1 |
| 9 | I | 1 | No | true | `"APLSI"` | 2 |
| 10 | R | 2 | Yes (row 2) | **false** | `"YIR"` | 1 |
| 11 | I | 1 | No | false | `"APLSII"` | 0 |
| 12 | N | 0 | Yes (row 0) | **true** | `"PAHN"` | 1 |
| 13 | G | 1 | No | true | `"APLSIIG"` | 2 |

**Final rows:**
```
rows[0] = "PAHN"
rows[1] = "APLSIIG"
rows[2] = "YIR"
```

**Result = "PAHN" + "APLSIIG" + "YIR" = "PAHNAPLSIIGYIR"** ✅

---

#### Example 2: `s = "PAYPALISHIRING"`, `numRows = 4`

**Initial State:** `rows = ["", "", "", ""]`, `currentRow = 0`, `goingDown = false`

| i | s[i] | currentRow | Bounce? | goingDown (after) | rows[currentRow] after append | currentRow (next) |
|---|------|-----------|---------|-------------------|-------------------------------|-------------------|
| 0 | P | 0 | Yes (row 0) | **true** | `"P"` | 1 |
| 1 | A | 1 | No | true | `"A"` | 2 |
| 2 | Y | 2 | No | true | `"Y"` | 3 |
| 3 | P | 3 | Yes (row 3) | **false** | `"P"` | 2 |
| 4 | A | 2 | No | false | `"YA"` | 1 |
| 5 | L | 1 | No | false | `"AL"` | 0 |
| 6 | I | 0 | Yes (row 0) | **true** | `"PI"` | 1 |
| 7 | S | 1 | No | true | `"ALS"` | 2 |
| 8 | H | 2 | No | true | `"YAH"` | 3 |
| 9 | I | 3 | Yes (row 3) | **false** | `"PI"` | 2 |
| 10 | R | 2 | No | false | `"YAHR"` | 1 |
| 11 | I | 1 | No | false | `"ALSI"` | 0 |
| 12 | N | 0 | Yes (row 0) | **true** | `"PIN"` | 1 |
| 13 | G | 1 | No | true | `"ALSIG"` | 2 |

**Final rows:**
```
rows[0] = "PIN"
rows[1] = "ALSIG"
rows[2] = "YAHR"
rows[3] = "PI"
```

**Result = "PIN" + "ALSIG" + "YAHR" + "PI" = "PINALSIGYAHRPI"** ✅

---

#### Example 3: `s = "A"`, `numRows = 1`

- `numRows === 1` → return `"A"` immediately. ✅

---

### Time and Space Complexity — Brute Force

**Time Complexity: O(n)**
- We loop through each character in the string exactly once → O(n).
- At the end, `rows.join("")` concatenates all row strings. The total number of characters across all rows is `n`, so this is also O(n).
- Total: **O(n)**

**Space Complexity: O(n)**
- We create `numRows` strings in the `rows` array. The total characters across all strings is `n` (each character is stored once).
- Total extra space: **O(n)**

> **Why is this considered "brute force"?** Although the time complexity is O(n), the approach uses O(n) extra space to store intermediate row strings. The optimized approach computes the result by directly calculating the index pattern, without building row strings, and still uses O(n) space for the result — but the logic is more elegant and avoids simulation overhead.

---

## Optimized Approach — Direct Index Calculation

### The Problem With Brute Force

In the brute force, we simulate the zigzag character by character, bouncing between rows. This works, but it's essentially "following the path" without understanding the **mathematical pattern** behind the zigzag.

Can we figure out, for each row, **exactly which characters belong to it** — without simulating?

### The Key Insight — The Cycle Pattern

Look at the zigzag for `numRows = 4`:

```
Row 0:  P           I           N         → indices: 0, 6, 12
Row 1:  A       L   S       I   G         → indices: 1, 5, 7, 11, 13
Row 2:  Y   A       H   R                 → indices: 2, 4, 8, 10
Row 3:  P           I                     → indices: 3, 9
```

The zigzag creates a **repeating cycle**. For `numRows = 4`:
- Going down: rows 0, 1, 2, 3 (4 steps)
- Going up: rows 2, 1 (2 steps — we don't repeat row 0 and row 3)
- Total cycle length = 4 + 2 = **6**

**General formula: `cycleLen = 2 * numRows - 2`**

Now let's look at the index patterns:

| Row | Main indices (spaced by cycleLen) | Diagonal indices |
|-----|-----------------------------------|------------------|
| 0 | 0, 6, 12, ... | None (top row has no diagonal) |
| 1 | 1, 7, 13, ... | 5, 11, ... (at `cycleLen - row = 6 - 1 = 5` within each cycle) |
| 2 | 2, 8, ... | 4, 10, ... (at `cycleLen - row = 6 - 2 = 4` within each cycle) |
| 3 | 3, 9, ... | None (bottom row has no diagonal) |

**The pattern:**
- For each row `r`, the main column characters appear at indices: `r, r + cycleLen, r + 2*cycleLen, ...`
- For middle rows (not first or last), there's also a **diagonal character** between each pair of main characters, at index: `j + cycleLen - 2 * r` (where `j` is the main column index).

### Algorithm

1. **Edge case:** If `numRows === 1` or `numRows >= s.length`, return `s`.
2. Compute `cycleLen = 2 * numRows - 2`.
3. For each row `r` from `0` to `numRows - 1`:
   - Walk through main column indices: `j = r, r + cycleLen, r + 2*cycleLen, ...`
   - At each `j`, append `s[j]` to the result.
   - If this is a **middle row** (not first or last row), also check the diagonal index: `diagIdx = j + cycleLen - 2 * r`. If it's within bounds, append `s[diagIdx]`.
4. Return the result.

### Full Solution Code

```js
var convert = function (s, numRows) {
    if (numRows === 1 || numRows >= s.length) return s;

    let result = "";
    let cycleLen = 2 * numRows - 2;

    for (let row = 0; row < numRows; row++) {
        for (let j = row; j < s.length; j += cycleLen) {
            result += s[j];

            let diagIdx = j + cycleLen - 2 * row;
            if (row > 0 && row < numRows - 1 && diagIdx < s.length) {
                result += s[diagIdx];
            }
        }
    }

    return result;
};
```

### Line-by-Line Code Explanation

```js
var convert = function (s, numRows) {
```
- We define the function `convert` that takes the string `s` and the number of rows `numRows`.

---

```js
    if (numRows === 1 || numRows >= s.length) return s;
```
- **Edge cases:** Same as brute force — if only 1 row or more rows than characters, the string stays the same.

---

```js
    let result = "";
```
- We initialize an empty string to build our answer.

---

```js
    let cycleLen = 2 * numRows - 2;
```
- We calculate the **cycle length** — the total number of characters in one full zigzag cycle.
- For `numRows = 4`: `cycleLen = 2 * 4 - 2 = 6`. This means every 6 characters, the zigzag pattern repeats.
- Why `2 * numRows - 2`? Going down takes `numRows` steps (rows 0 to numRows-1), going back up takes `numRows - 2` steps (rows numRows-2 to 1, skipping the top and bottom since they don't repeat). Total = `numRows + (numRows - 2) = 2 * numRows - 2`.

---

```js
    for (let row = 0; row < numRows; row++) {
```
- We process the zigzag **row by row**, from top (row 0) to bottom (row numRows-1). For each row, we collect all characters that belong to it.

---

```js
        for (let j = row; j < s.length; j += cycleLen) {
```
- Within each row, the **main column** characters appear at indices: `row, row + cycleLen, row + 2*cycleLen, ...`
- We start at index `row` and jump by `cycleLen` each time.
- Example for row 1 with cycleLen 6: indices 1, 7, 13, ...

---

```js
            result += s[j];
```
- We add the main column character to the result.

---

```js
            let diagIdx = j + cycleLen - 2 * row;
```
- We calculate the **diagonal character's index** within this cycle.
- The diagonal character sits between two main columns. Its position within the cycle is `cycleLen - row` steps from the start of the cycle, which translates to index `j + cycleLen - 2 * row`.
- Example: For row 1, `j = 1`, `cycleLen = 6`: `diagIdx = 1 + 6 - 2*1 = 5`. Character at index 5 is `L`, which is indeed the diagonal character between `A` (index 1) and `S` (index 7).

---

```js
            if (row > 0 && row < numRows - 1 && diagIdx < s.length) {
                result += s[diagIdx];
            }
```
- We only add the diagonal character if:
  - `row > 0`: Not the first row (top row has no diagonal — the diagonal would overlap with the next main column character).
  - `row < numRows - 1`: Not the last row (bottom row has no diagonal — same reason).
  - `diagIdx < s.length`: The diagonal index is within the string bounds.

---

```js
        }
    }

    return result;
};
```
- After processing all rows, `result` contains all characters in the correct zigzag reading order. Return it.

---

### Dry Run — Optimized (Direct Index Calculation)

---

#### Example 1: `s = "PAYPALISHIRING"`, `numRows = 3`

```
Index:  0  1  2  3  4  5  6  7  8  9  10 11 12 13
Char:   P  A  Y  P  A  L  I  S  H  I  R  I  N  G
```

**cycleLen = 2 * 3 - 2 = 4**

**Row 0** (`row = 0`):
| j | s[j] | diagIdx = j + 4 - 0 | Is middle row? | Diagonal char | result so far |
|---|------|---------------------|----------------|---------------|---------------|
| 0 | P | 4 | No (row 0) | skip | `"P"` |
| 4 | A | 8 | No (row 0) | skip | `"PA"` |
| 8 | H | 12 | No (row 0) | skip | `"PAH"` |
| 12 | N | 16 | No (row 0) | skip | `"PAHN"` |

**Row 1** (`row = 1`):
| j | s[j] | diagIdx = j + 4 - 2 = j + 2 | Is middle row? | diagIdx < 14? | s[diagIdx] | result so far |
|---|------|------------------------------|----------------|---------------|------------|---------------|
| 1 | A | 3 | Yes | Yes | P | `"PAHNAP"` |
| 5 | L | 7 | Yes | Yes | S | `"PAHNAPLS"` |
| 9 | I | 11 | Yes | Yes | I | `"PAHNAPLSII"` |
| 13 | G | 15 | Yes | No (15 >= 14) | skip | `"PAHNAPLSIIG"` |

**Row 2** (`row = 2`):
| j | s[j] | diagIdx = j + 4 - 4 = j | Is middle row? | Diagonal char | result so far |
|---|------|--------------------------|----------------|---------------|---------------|
| 2 | Y | 2 | No (row 2 = numRows-1) | skip | `"PAHNAPLSIIGY"` |
| 6 | I | 6 | No (row 2 = numRows-1) | skip | `"PAHNAPLSIIGYI"` |
| 10 | R | 10 | No (row 2 = numRows-1) | skip | `"PAHNAPLSIIGYIR"` |

**Result = "PAHNAPLSIIGYIR"** ✅

---

#### Example 2: `s = "PAYPALISHIRING"`, `numRows = 4`

```
Index:  0  1  2  3  4  5  6  7  8  9  10 11 12 13
Char:   P  A  Y  P  A  L  I  S  H  I  R  I  N  G
```

**cycleLen = 2 * 4 - 2 = 6**

**Row 0** (`row = 0`):
| j | s[j] | Is middle row? | result so far |
|---|------|----------------|---------------|
| 0 | P | No (row 0) | `"P"` |
| 6 | I | No (row 0) | `"PI"` |
| 12 | N | No (row 0) | `"PIN"` |

**Row 1** (`row = 1`):
| j | s[j] | diagIdx = j + 6 - 2 = j + 4 | diagIdx < 14? | s[diagIdx] | result so far |
|---|------|------------------------------|---------------|------------|---------------|
| 1 | A | 5 | Yes | L | `"PINAL"` |
| 7 | S | 11 | Yes | I | `"PINALSI"` |
| 13 | G | 17 | No | skip | `"PINALSIG"` |

**Row 2** (`row = 2`):
| j | s[j] | diagIdx = j + 6 - 4 = j + 2 | diagIdx < 14? | s[diagIdx] | result so far |
|---|------|------------------------------|---------------|------------|---------------|
| 2 | Y | 4 | Yes | A | `"PINALSIGYA"` |
| 8 | H | 10 | Yes | R | `"PINALSIGYAHR"` |

**Row 3** (`row = 3`):
| j | s[j] | Is middle row? | result so far |
|---|------|----------------|---------------|
| 3 | P | No (row 3 = numRows-1) | `"PINALSIGYAHRP"` |
| 9 | I | No (row 3 = numRows-1) | `"PINALSIGYAHRPI"` |

**Result = "PINALSIGYAHRPI"** ✅

---

#### Example 3: `s = "A"`, `numRows = 1`

- `numRows === 1` → return `"A"` immediately. ✅

---

### Time and Space Complexity — Optimized

**Time Complexity: O(n)**
- The outer loop runs `numRows` times.
- The inner loop, across ALL iterations of the outer loop, visits each character at most once (every character belongs to exactly one row and is either a main column or diagonal character).
- Total characters processed = `n`.
- Total: **O(n)**

**Space Complexity: O(n)**
- We build the `result` string which holds `n` characters.
- No extra arrays or data structures beyond the result.
- Total: **O(n)** (this is unavoidable since we need to return a string of length `n`).

> **Why is this considered "optimized"?** Although both approaches are O(n) in time and O(n) in space (for the result string), the optimized approach is more elegant — it directly calculates which characters belong to each row using math, rather than simulating the bouncing process. It avoids maintaining `numRows` separate strings and the direction-tracking logic. In practice, this approach also has slightly better performance due to fewer conditional checks per character.

---

### Comparison: Brute Force vs Optimized

| Aspect | Brute Force (Simulate Rows) | Optimized (Direct Index) |
|--------|----------------------------|-----------------------------|
| **Time Complexity** | O(n) | O(n) |
| **Space Complexity** | O(n) | O(n) |
| **Approach** | Simulate zigzag path, collect chars per row | Calculate indices mathematically |
| **Extra Data Structures** | Array of `numRows` strings | None (just result string) |
| **Readability** | Very intuitive ✅ | Requires understanding cycle pattern |
| **Conditional Checks** | Direction flip every step | Only for middle rows |
| **Core Idea** | Bounce a pointer between rows, append chars | Use `cycleLen = 2*numRows - 2` to jump to correct indices |
| **Best For** | Quick implementation, interviews | Understanding the math, competitive programming |

> **Summary:** Both approaches are O(n) time and O(n) space. The brute force simulates the zigzag path by bouncing a row pointer and collecting characters. The optimized approach uses the mathematical cycle pattern (`cycleLen = 2 * numRows - 2`) to directly compute which indices belong to each row — main column indices at `j = row, row + cycleLen, ...` and diagonal indices at `j + cycleLen - 2*row`. Both are perfectly acceptable in interviews.

---

### 🧠 Pattern to Memorize

#### Pattern Name: **"Cycle / Period Pattern"** — Identify the repeating unit and compute indices directly

#### When to Spot This Pattern

Ask yourself these questions. If you answer **YES** to most of them, this pattern likely applies:

| Question | Zigzag Conversion answer |
|----------|--------------------------|
| Does the problem involve a **repeating pattern** or cycle? | ✅ Yes — the zigzag repeats every `2*numRows - 2` characters |
| Can you derive a **formula** for which position each element ends up in? | ✅ Yes — main indices at `row + k*cycleLen`, diagonals at `row + k*cycleLen + cycleLen - 2*row` |
| Is the problem about **reordering** or **rearranging** elements based on a spatial pattern? | ✅ Yes — rearranging string based on zigzag grid layout |
| Can you **group elements** by some property (row, column, etc.) and process groups in order? | ✅ Yes — group by row, then read rows in order |

#### The Two-Step Template

**Step 1 (Brute Force):** Simulate the process.
```
Create storage for each group (row/bucket).
Walk through elements one by one, placing each in the correct group.
Combine groups in order.
```

**Step 2 (Optimize):** Find the mathematical cycle.
```
cycleLen = length of one full cycle
For each group:
    Jump directly to the elements that belong to this group
    using index arithmetic (start + k * cycleLen).
```

#### Trigger Phrases in Problem Statements

When you see these words/patterns in a problem, think of this approach:

- "**Zigzag**" / "**snake**" / "**spiral**" pattern
- "**Write in a pattern, read in another order**"
- "**Rearrange**" based on a **geometric layout**
- "**Repeating cycle**" of length `k`
- "**Row by row**" / "**column by column**" reading

#### Similar Problems to Practice

| # | Problem | Difficulty | Key Connection |
|---|---------|-----------|----------------|
| 6 | [Zigzag Conversion](https://leetcode.com/problems/zigzag-conversion/) | Medium | This problem! Cycle-based index calculation |
| 54 | [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | Medium | Reading a 2D grid in a non-trivial order |
| 59 | [Spiral Matrix II](https://leetcode.com/problems/spiral-matrix-ii/) | Medium | Writing to a 2D grid in a spiral pattern |
| 498 | [Diagonal Traverse](https://leetcode.com/problems/diagonal-traverse/) | Medium | Zigzag traversal of a matrix |
| 1260 | [Shift 2D Grid](https://leetcode.com/problems/shift-2d-grid/) | Easy | Index manipulation on a grid layout |
| 885 | [Spiral Matrix III](https://leetcode.com/problems/spiral-matrix-iii/) | Medium | Spiral traversal with cycle-based steps |

#### Quick Recall Cheat Sheet

```
🔑 Key Formula:  cycleLen = 2 * numRows - 2

🐢 Brute:       Simulate bounce (track row + direction) → O(n) time, O(n) space
🚀 Optimized:   Direct index jump per row → O(n) time, O(n) space

💡 Core trick:   Each row has main chars at j = row + k*cycleLen
                 Middle rows also have diagonal chars at j + cycleLen - 2*row
                 First & last rows have NO diagonal chars
```
