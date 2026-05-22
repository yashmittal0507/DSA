# Disjoint Sets Union (DSU) — Complete Notes

---

## 1. What is a Disjoint Set?

Imagine you have a bunch of **people at a party** and they form **friend groups**.

- At first, **every person is their own group** (no friends yet).
- When two people become friends, their **groups merge** into one.
- You can quickly ask: **"Are person A and person B in the same friend group?"**

A **Disjoint Set** (also called **Union-Find**) is a data structure that does exactly this:
- It keeps track of **non-overlapping groups** (sets).
- It supports two main operations: **Find** and **Union**.

> **Disjoint** means the sets **never overlap** — every element belongs to exactly ONE set.

---

## 2. Why Do We Need DSU?

DSU is used when we need to:
1. **Group things together** dynamically.
2. **Check if two things are in the same group** very fast.

### Real-life Use Cases:
| Use Case | What DSU Does |
|---|---|
| **Kruskal's Algorithm (MST)** | Check if adding an edge creates a cycle |
| **Network connectivity** | Are two computers connected? |
| **Friend circles** | Are two people in the same friend group? |
| **Image processing** | Group connected pixels |

---

## 3. The Two Core Operations

### 3.1 `find(x)` — "Who is the leader of x's group?"

Every group has a **leader** (called the **root** or **representative**).
`find(x)` follows the chain of parents until it reaches the root.

```
If parent[x] = x  →  x is the root (leader)
If parent[x] ≠ x  →  keep going up: find(parent[x])
```

### 3.2 `union(x, y)` — "Merge the groups of x and y"

1. Find the root of x → `rootX`
2. Find the root of y → `rootY`
3. If `rootX === rootY` → they're **already in the same group**, do nothing (return `false`)
4. If different → **make one root point to the other** (return `true`)

---

## 4. Step-by-Step Example (Naive Version)

Let's say we have **5 elements**: `0, 1, 2, 3, 4`

### Step 1: Initialize — Every element is its own parent (its own group)

```
parent = [0, 1, 2, 3, 4]

Groups: {0}, {1}, {2}, {3}, {4}

Visual:
  0    1    2    3    4       ← each node points to itself
```

### Step 2: `union(0, 1)` — Merge group of 0 and group of 1

```
find(0) = 0,  find(1) = 1  →  Different roots → merge!
Set parent[1] = 0

parent = [0, 0, 2, 3, 4]

Groups: {0, 1}, {2}, {3}, {4}

Visual:
  0    2    3    4
  |
  1           ← 1's parent is now 0
```

### Step 3: `union(2, 3)` — Merge group of 2 and group of 3

```
find(2) = 2,  find(3) = 3  →  Different roots → merge!
Set parent[3] = 2

parent = [0, 0, 2, 2, 4]

Groups: {0, 1}, {2, 3}, {4}

Visual:
  0    2    4
  |    |
  1    3
```

### Step 4: `union(1, 3)` — Merge group of 1 and group of 3

```
find(1) → parent[1]=0, parent[0]=0 → root is 0
find(3) → parent[3]=2, parent[2]=2 → root is 2
Different roots → merge! Set parent[2] = 0

parent = [0, 0, 0, 2, 4]

Groups: {0, 1, 2, 3}, {4}

Visual:
     0          4
    / \
   1   2
       |
       3
```

### Step 5: Check — `find(1) === find(3)`?

```
find(1) → parent[1]=0 → root is 0
find(3) → parent[3]=2 → parent[2]=0 → root is 0
Both roots = 0 → YES, same group! ✅
```

### JavaScript — Naive Implementation

```javascript
// ==========================================
//  NAIVE DSU IMPLEMENTATION (No optimization)
// ==========================================

class NaiveDSU {
    constructor(n) {
        // Every element is its own parent initially
        this.parent = [];
        for (let i = 0; i < n; i++) {
            this.parent[i] = i;
        }
    }

    // find(x): Walk up the parent chain until we reach the root
    find(x) {
        while (this.parent[x] !== x) {
            x = this.parent[x];
        }
        return x;
    }

    // union(x, y): Merge two groups. Returns true if merged, false if already same group.
    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX === rootY) return false; // Already in same group

        this.parent[rootY] = rootX; // Attach rootY under rootX
        return true;
    }

    // connected(x, y): Check if x and y are in the same group
    connected(x, y) {
        return this.find(x) === this.find(y);
    }
}

// ---------- Test ----------
const dsu = new NaiveDSU(5);

dsu.union(0, 1);
console.log(dsu.parent); // [0, 0, 2, 3, 4]

dsu.union(2, 3);
console.log(dsu.parent); // [0, 0, 2, 2, 4]

dsu.union(1, 3);
console.log(dsu.parent); // [0, 0, 0, 2, 4]

console.log(dsu.connected(1, 3)); // true  ✅
console.log(dsu.connected(0, 4)); // false ✅
```

---

## 5. The Problem With Naive Approach

Consider this sequence of unions:

```
union(0, 1) → parent[1] = 0
union(1, 2) → find(1)=0, parent[2] = 0
union(2, 3) → find(2)=0, parent[3] = 0
union(3, 4) → find(3)=0, parent[4] = 0
```

This creates a nice flat tree. But what if we're unlucky?

```
union(1, 0) → parent[0] = 1
union(2, 1) → parent[1] = 2
union(3, 2) → parent[2] = 3
union(4, 3) → parent[3] = 4
```

Now the tree becomes a **long chain**:
```
4 → 3 → 2 → 1 → 0
```

`find(0)` has to walk **4 steps** to reach root. This makes find **O(n)** in worst case!

**Solution**: We use two optimizations — **Path Compression** and **Union by Rank**.

---

## 6. Optimization 1: Path Compression (in `find`)

### The Idea

When we call `find(x)`, we walk up to the root. On the way back, we **make every node point directly to the root**.

This way, **next time** we call `find()` on any of those nodes, it's **instant** (one step).

### The Code:
```javascript
find(x) {
    if (this.parent[x] !== x) {
        this.parent[x] = this.find(this.parent[x]); // ← Recursively compress!
    }
    return this.parent[x];
}
```

**How it works line by line:**
1. If `x` is NOT the root (`parent[x] !== x`)...
2. Recursively call `find(parent[x])` → this goes up the chain until it hits the root
3. Whatever the root is, **OVERWRITE `parent[x]` with that root** ← THIS is the compression
4. Return the root

> **Key insight**: The recursion first goes ALL the way up to the root.
> Then as the recursive calls return, EACH node's parent gets overwritten to the root.
> So after ONE `find()` call, the ENTIRE chain becomes flat.

---

### 🔥 DRY RUN: Path Compression

**Setup**: Suppose we have this ugly long chain (worst case from naive approach):

```
parent = [1, 2, 3, 4, 4]

Tree (a tall chain):
    4          ← root (parent[4]=4)
    |
    3          ← parent[3]=4
    |
    2          ← parent[2]=3
    |
    1          ← parent[1]=2
    |
    0          ← parent[0]=1
```

Now let's call **`find(0)`** and trace EVERY step:

---

**Call 1: `find(0)`**
```
x = 0
parent[0] = 1
Is parent[0] !== 0?  →  1 !== 0  →  YES
So we do:  parent[0] = find(parent[0])  →  parent[0] = find(1)
                                              ↓
                                    (must resolve find(1) first!)
```

**Call 2: `find(1)` (called from find(0))**
```
x = 1
parent[1] = 2
Is parent[1] !== 1?  →  2 !== 1  →  YES
So we do:  parent[1] = find(parent[1])  →  parent[1] = find(2)
                                              ↓
                                    (must resolve find(2) first!)
```

**Call 3: `find(2)` (called from find(1))**
```
x = 2
parent[2] = 3
Is parent[2] !== 2?  →  3 !== 2  →  YES
So we do:  parent[2] = find(parent[2])  →  parent[2] = find(3)
                                              ↓
                                    (must resolve find(3) first!)
```

**Call 4: `find(3)` (called from find(2))**
```
x = 3
parent[3] = 4
Is parent[3] !== 3?  →  4 !== 3  →  YES
So we do:  parent[3] = find(parent[3])  →  parent[3] = find(4)
                                              ↓
                                    (must resolve find(4) first!)
```

**Call 5: `find(4)` (called from find(3))** ← BASE CASE!
```
x = 4
parent[4] = 4
Is parent[4] !== 4?  →  4 !== 4  →  NO! (x IS the root)
Skip the if block
return parent[4]  →  return 4  🎯 ROOT FOUND!
```

---

Now the recursion **UNWINDS** — this is where the magic happens:

**Back in Call 4: `find(3)`**
```
find(4) returned 4
parent[3] = 4      ← parent[3] was already 4, no change
return parent[3]   → return 4
```

**Back in Call 3: `find(2)`**
```
find(3) returned 4
parent[2] = 4      ← 🔥 COMPRESSED! Was 3, now directly points to root 4
return parent[2]   → return 4
```

**Back in Call 2: `find(1)`**
```
find(2) returned 4
parent[1] = 4      ← 🔥 COMPRESSED! Was 2, now directly points to root 4
return parent[1]   → return 4
```

**Back in Call 1: `find(0)`**
```
find(1) returned 4
parent[0] = 4      ← 🔥 COMPRESSED! Was 1, now directly points to root 4
return parent[0]   → return 4
```

---

**Final Result:**
```
BEFORE find(0):                    AFTER find(0):
parent = [1, 2, 3, 4, 4]          parent = [4, 4, 4, 4, 4]

Tree BEFORE:              Tree AFTER:
    4                           4
    |                       / | | \
    3                      0  1  2  3
    |
    2                     Everyone points directly to root!
    |                     Next find() on ANY node = O(1) instant!
    1
    |
    0
```

---

### Another Quick Example:

```
parent = [0, 0, 1, 2, 4]

Tree:
  0     4
  |
  1
  |
  2
  |
  3

find(3):
  find(3) → parent[3]=2, not root → parent[3] = find(2)
    find(2) → parent[2]=1, not root → parent[2] = find(1)
      find(1) → parent[1]=0, not root → parent[1] = find(0)
        find(0) → parent[0]=0, IS root → return 0  🎯
      parent[1] = 0 (was already 0, no change) → return 0
    parent[2] = 0  🔥 (was 1, now 0) → return 0
  parent[3] = 0  🔥 (was 2, now 0) → return 0

AFTER: parent = [0, 0, 0, 0, 4]

Tree AFTER:
    0        4
  / | \
 1   2  3      ← all flattened!
```

---

## 7. Optimization 2: Union by Rank (in `union`)

### The Idea

When merging two groups, we **attach the shorter tree under the taller tree**.

This keeps the overall tree **as flat as possible** so that `find()` stays fast.

### What is Rank?

`rank[x]` is an **upper bound on the height** of the subtree rooted at `x`.

Think of it like this:
- **rank = 0** → just a single node, no children
- **rank = 1** → the node has at least one child directly below
- **rank = 2** → the tree is at least 2 levels deep

> **Why "upper bound"?** Because path compression can make the tree shorter than the rank suggests.
> We don't bother updating rank during compression (too expensive). So rank is an approximation.

### The 3 Rules:

| Scenario | What Happens | Why? |
|---|---|---|
| `rank[rootX] < rank[rootY]` | Attach `rootX` under `rootY` | Shorter tree goes under taller |
| `rank[rootX] > rank[rootY]` | Attach `rootY` under `rootX` | Shorter tree goes under taller |
| `rank[rootX] === rank[rootY]` | Attach either way, then **rank++** on new root | Tree got one level taller |

> **Why rank++ only when equal?** When ranks are different, the taller tree's height doesn't change after absorbing a shorter tree. Only when both are the same height does the combined tree grow taller by 1.

### The Code:
```javascript
union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX === rootY) return false;

    // Attach smaller tree under bigger tree
    if (this.rank[rootX] < this.rank[rootY]) {
        this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
        this.parent[rootY] = rootX;
    } else {
        // Same rank → pick one, increase its rank
        this.parent[rootY] = rootX;
        this.rank[rootX]++;
    }

    return true;
}
```

---

### 🔥 DRY RUN: Union by Rank (Full Example with 6 elements)

**Initialize**: 6 elements (0 to 5)
```
parent = [0, 1, 2, 3, 4, 5]
rank   = [0, 0, 0, 0, 0, 0]

Tree: 0   1   2   3   4   5   (all separate, all rank 0)
```

---

**Step 1: `union(0, 1)`**
```
find(0) = 0  (rootX)
find(1) = 1  (rootY)
rootX !== rootY → merge!

rank[0] = 0,  rank[1] = 0  →  EQUAL ranks!
  → parent[1] = 0    (attach rootY under rootX)
  → rank[0]++        (0 → 1, because tree got taller)

parent = [0, 0, 2, 3, 4, 5]
rank   = [1, 0, 0, 0, 0, 0]

Tree:
  0(rank=1)    2    3    4    5
  |
  1
```

---

**Step 2: `union(2, 3)`**
```
find(2) = 2  (rootX)
find(3) = 3  (rootY)
rootX !== rootY → merge!

rank[2] = 0,  rank[3] = 0  →  EQUAL ranks!
  → parent[3] = 2
  → rank[2]++    (0 → 1)

parent = [0, 0, 2, 2, 4, 5]
rank   = [1, 0, 1, 0, 0, 0]

Tree:
  0(rank=1)    2(rank=1)    4    5
  |            |
  1            3
```

---

**Step 3: `union(4, 5)`**
```
find(4) = 4  (rootX)
find(5) = 5  (rootY)
rootX !== rootY → merge!

rank[4] = 0,  rank[5] = 0  →  EQUAL ranks!
  → parent[5] = 4
  → rank[4]++    (0 → 1)

parent = [0, 0, 2, 2, 4, 4]
rank   = [1, 0, 1, 0, 1, 0]

Tree:
  0(rank=1)    2(rank=1)    4(rank=1)
  |            |            |
  1            3            5
```

---

**Step 4: `union(1, 3)`** — This merges two groups!
```
find(1):
  parent[1] = 0
  parent[0] = 0 → root! (path compression: parent[1] = 0, already was 0)
  → returns 0  (rootX = 0)

find(3):
  parent[3] = 2
  parent[2] = 2 → root! (path compression: parent[3] = 2, already was 2)
  → returns 2  (rootY = 2)

rootX=0, rootY=2 → Different → merge!

rank[0] = 1,  rank[2] = 1  →  EQUAL ranks!
  → parent[2] = 0    (attach rootY=2 under rootX=0)
  → rank[0]++        (1 → 2)

parent = [0, 0, 0, 2, 4, 4]
rank   = [2, 0, 1, 0, 1, 0]

Tree:
     0(rank=2)         4(rank=1)
    / \                |
   1   2(rank=1)       5
       |
       3
```

---

**Step 5: `union(3, 5)`** — Merges all into one group!
```
find(3):
  parent[3] = 2, not root
    find(2): parent[2] = 0, not root
      find(0): parent[0] = 0, IS root → return 0
    parent[2] = 0 (already 0) → return 0
  parent[3] = 0  🔥 PATH COMPRESSION! (was 2, now directly 0)
  → returns 0  (rootX = 0)

find(5):
  parent[5] = 4, not root
    find(4): parent[4] = 4, IS root → return 4
  parent[5] = 4 (already 4) → return 4
  → returns 4  (rootY = 4)

rootX=0, rootY=4 → Different → merge!

rank[0] = 2,  rank[4] = 1  →  rank[rootX] > rank[rootY]!
  → parent[4] = 0    (attach shorter tree 4 under taller tree 0)
  → rank does NOT change (taller tree absorbs shorter, no height increase)

parent = [0, 0, 0, 0, 0, 4]
rank   = [2, 0, 1, 0, 1, 0]

Final Tree:
         0(rank=2)
       / | \  \
      1  2   3  4(rank=1)
                |
                5

Note: 3 now points directly to 0 (thanks to path compression in the find step!)
Without path compression, 3 would still point to 2, making the tree taller.
```

---

**Step 6: Let's verify — `find(5)` after everything**
```
find(5):
  parent[5] = 4, not root
    find(4): parent[4] = 0, not root
      find(0): parent[0] = 0, IS root → return 0
    parent[4] = 0 (already 0) → return 0
  parent[5] = 0  🔥 PATH COMPRESSION! (was 4, now directly 0)
  → returns 0

After this find:
parent = [0, 0, 0, 0, 0, 0]

Tree is now COMPLETELY FLAT:
         0
      / | | | \
     1  2  3  4  5     ← Every node one step from root!
```

> **See how Path Compression + Union by Rank work together?**
> - **Union by Rank** prevents the tree from getting tall in the first place
> - **Path Compression** flattens whatever height exists when you do a `find()`
> - Together, they make every operation nearly **O(1)**

---

### Without Union by Rank — Why It Matters

> **Common confusion:** "Path compression eventually flattens everything anyway, so why bother with rank?"
>
> **The catch:** Path compression is **lazy** — it flattens nodes ONLY when you call `find()` on them, and ONLY along that specific path. If you never call `find()` on a deep node, it stays deep. So without rank, you can build a tall chain via `union()` calls alone, and the **first** `find()` on the deepest node is **O(n)**. Compression fixes the tree only AFTER paying that cost. Rank stops the chain from forming in the first place.

---

#### Concrete Example: 5 nodes (0, 1, 2, 3, 4)

**WITHOUT rank** — say the rule is "attach first argument's root under second argument's root":

```
Start:  parent = [0, 1, 2, 3, 4]    (everyone is their own root)

union(1, 0):
  find(1)=1, find(0)=0 → parent[1] = 0... wait, rule says first under second
  → parent[1] = 0                          Hmm, let me use a clearer bad rule.
```

Let me use the rule: **"always attach rootX under rootY"** (first arg's root goes under second arg's root):

```
Start:  parent = [0, 1, 2, 3, 4]

──────────────────────────────────────────────
union(0, 1):  rootX=0, rootY=1 → parent[0] = 1
              parent = [1, 1, 2, 3, 4]

              Tree:    1
                       |
                       0

──────────────────────────────────────────────
union(1, 2):  find(1)=1, find(2)=2 → parent[1] = 2
              (Note: 0 still points to 1! No find() called on 0,
               so path compression never touches it.)
              parent = [1, 2, 2, 3, 4]

              Tree:    2
                       |
                       1
                       |
                       0      ← 0 sits at depth 2

──────────────────────────────────────────────
union(2, 3):  find(2)=2, find(3)=3 → parent[2] = 3
              parent = [1, 2, 3, 3, 4]

              Tree:    3
                       |
                       2
                       |
                       1
                       |
                       0      ← 0 now at depth 3

──────────────────────────────────────────────
union(3, 4):  find(3)=3, find(4)=4 → parent[3] = 4
              parent = [1, 2, 3, 4, 4]

              Tree:    4
                       |
                       3
                       |
                       2
                       |
                       1
                       |
                       0      ← 0 buried at depth 4!
```

Now call **`find(0)`** for the first time:
```
0 → 1 → 2 → 3 → 4    (walks 4 steps — O(n)!)
```
Yes, after this call path compression flattens everything. But that **first** `find(0)` paid the full O(n) cost. If you had a million nodes, that's a million-step walk.

---

#### Same sequence WITH rank:

```
Start:  parent = [0, 1, 2, 3, 4]
        rank   = [0, 0, 0, 0, 0]

──────────────────────────────────────────────
union(0, 1):  rank equal (0=0) → parent[0]=1, rank[1]=1
              parent = [1, 1, 2, 3, 4]
              rank   = [0, 1, 0, 0, 0]

              Tree:    1(rank=1)
                       |
                       0

──────────────────────────────────────────────
union(1, 2):  find(1)=1, find(2)=2
              rank[1]=1 > rank[2]=0 → parent[2] = 1
                                       (smaller tree under bigger!)
              parent = [1, 1, 1, 3, 4]
              rank   = [0, 1, 0, 0, 0]   (rank doesn't change)

              Tree:      1(rank=1)
                        / \
                       0   2          ← still depth 1!

──────────────────────────────────────────────
union(2, 3):  find(2)=1, find(3)=3
              rank[1]=1 > rank[3]=0 → parent[3] = 1
              parent = [1, 1, 1, 1, 4]

              Tree:       1(rank=1)
                        / | \
                       0  2  3        ← still depth 1!

──────────────────────────────────────────────
union(3, 4):  find(3)=1, find(4)=4
              rank[1]=1 > rank[4]=0 → parent[4] = 1
              parent = [1, 1, 1, 1, 1]

              Tree:        1(rank=1)
                         / | | \
                        0  2  3  4    ← depth 1, perfectly flat!
```

Now `find(0)` is **O(1)** — node 0 was never deep to begin with.

---

#### The Punchline

|  | Without Rank | With Rank |
|---|---|---|
| Tree depth during unions | Can grow to **O(n)** | Stays at **O(log n)** |
| First `find()` on deep node | **O(n)** (expensive!) | **O(1)** |
| After that find | Flat (compression kicks in) | Already flat |

> **Path compression is REACTIVE** — it cleans up tall trees after you walk them.
> **Union by Rank is PROACTIVE** — it prevents tall trees from ever forming.
>
> Without rank, you pay the worst-case cost the first time you `find()` a deep node. With rank, you never pay it.
>
> Theoretically: path compression alone gives **O(log n)** amortized per operation. Path compression **+** union by rank gives **O(α(n)) ≈ O(1)** — nearly constant. That's why both optimizations are used together.

---

## 8. Full Optimized DSU Implementation

```javascript
// ==========================================
//  OPTIMIZED DSU (Path Compression + Union by Rank)
// ==========================================

class DSU {
    constructor(n) {
        this.parent = [];
        this.rank = [];

        for (let i = 0; i < n; i++) {
            this.parent[i] = i;  // Everyone is their own leader
            this.rank[i] = 0;    // Everyone starts at rank 0
        }
    }

    // find(x) with PATH COMPRESSION
    // After this call, x and all its ancestors point directly to the root
    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }

    // union(x, y) with UNION BY RANK
    // Merges the groups of x and y
    // Returns true if merged, false if already same group
    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX === rootY) return false; // Same group already

        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }

        return true;
    }

    // connected(x, y): Check if x and y are in the same group
    connected(x, y) {
        return this.find(x) === this.find(y);
    }
}

// ---------- Test ----------
const dsu = new DSU(6);

dsu.union(0, 1);  // {0,1}, {2}, {3}, {4}, {5}
dsu.union(2, 3);  // {0,1}, {2,3}, {4}, {5}
dsu.union(4, 5);  // {0,1}, {2,3}, {4,5}
dsu.union(0, 2);  // {0,1,2,3}, {4,5}

console.log(dsu.connected(1, 3)); // true  ✅  (both under root 0)
console.log(dsu.connected(0, 5)); // false ✅  (different groups)

dsu.union(3, 5);  // {0,1,2,3,4,5}
console.log(dsu.connected(0, 5)); // true  ✅  (now connected!)
```

---

## 9. Time Complexity

| Operation | Naive | Optimized (PC + Rank) |
|---|---|---|
| `find(x)` | O(n) worst case | O(α(n)) ≈ **O(1)** |
| `union(x, y)` | O(n) worst case | O(α(n)) ≈ **O(1)** |
| `connected(x, y)` | O(n) worst case | O(α(n)) ≈ **O(1)** |

> **α(n)** is the **Inverse Ackermann function**. It grows SO slowly that for all practical purposes (even n = 10^80, the number of atoms in the universe), **α(n) ≤ 4**. So you can think of it as constant time O(1).

---

## 10. DSU in Kruskal's Algorithm — The Key Connection

### What is a Minimum Spanning Tree (MST)?

Imagine you're a network engineer and you have **5 cities**. You need to lay **fiber-optic cable** so that **every city can reach every other city** (directly or indirectly). Each possible cable has a **cost** (length, terrain difficulty, etc.).

You want to:
1. **Connect all cities** (so the network is one piece — no city is left out).
2. Use the **minimum total cost** of cable.
3. Use **no redundant cables** (no cycles — if A is connected to B, and B to C, you don't need an A-C cable too).

That's a **Minimum Spanning Tree**.

---

#### Breaking down the name:

| Word | Meaning |
|---|---|
| **Tree** | A connected graph with **no cycles**. For `n` nodes, a tree has exactly **`n - 1` edges**. |
| **Spanning** | It includes (spans) **ALL** the nodes of the original graph — nobody left out. |
| **Minimum** | Among all possible spanning trees, this one has the **smallest total edge weight**. |

So a **Minimum Spanning Tree** = "pick a subset of edges that touches every node, forms no cycles, and has the lowest total weight."

---

#### Simple Example:

Original graph (4 cities, with cable costs):
```
        10
    A ────── C
    │ \      │
  1 │  \3    │ 2
    │   \    │
    B ────── D
        4
```

Edges and costs:
- A–B: 1
- A–D: 3
- B–D: 4
- A–C: 10
- C–D: 2

**Several ways to "span" all 4 nodes** (each uses exactly 4-1 = 3 edges, no cycles):

```
Option 1: A-B (1) + A-D (3) + A-C (10) = 14
   A
  /|\
 B D C

Option 2: A-B (1) + A-D (3) + C-D (2) = 6   ← MINIMUM!
   A         The MST!
  /|
 B D
   |
   C

Option 3: A-B (1) + B-D (4) + C-D (2) = 7
 A
 |
 B
 |
 D
 |
 C
```

The **MST is Option 2** with total cost **6**. It connects all 4 nodes, has no cycles, uses exactly 3 edges, and has the lowest possible total cost.

---

#### Key Properties of an MST:

1. **Always has exactly `n - 1` edges** (where n = number of nodes).
2. **No cycles** — adding any one more edge from the original graph would create a cycle.
3. **All nodes are connected** — you can travel between any two nodes using only MST edges.
4. **Not always unique** — multiple MSTs can exist if edge weights tie, but they all have the same total cost.

---

#### Real-life Use Cases:

| Scenario | What the MST Represents |
|---|---|
| **Network cabling** | Cheapest way to connect all offices |
| **Road construction** | Minimum road length to connect all towns |
| **Electrical grids** | Minimum wire to power all houses |
| **Cluster analysis** | Group similar data points with minimum total distance |
| **Approximating TSP** | Used as a starting point for the Traveling Salesman Problem |

---

### What is Kruskal's Algorithm?

Kruskal's finds the **Minimum Spanning Tree (MST)** — the cheapest way to connect all nodes.

### Algorithm Steps:
1. **Sort** all edges by weight (cheapest first).
2. For each edge (u, v, cost) in sorted order:
   - **Check**: Are `u` and `v` already connected? → `find(u) === find(v)?`
   - If **NO** (different groups) → **Add this edge to MST**, call `union(u, v)`
   - If **YES** (same group) → **Skip** (adding it would create a cycle!)
3. Stop when you've added **n - 1 edges** (where n = number of nodes).

### Why Does DSU Work Perfectly Here?

| Kruskal's Needs | DSU Provides |
|---|---|
| "Are u and v already connected?" | `find(u) === find(v)` |
| "Connect u and v" | `union(u, v)` |
| "Detect if adding edge creates a cycle" | Returns `false` from `union()` when same group |

### Visual Walkthrough

Given 4 islands, edges: `[1,2,1], [4,3,2], [1,4,3], [2,3,4], [1,3,10]`

**Step 1: Sort by cost**
```
[1, 2, 1]  → cost 1
[4, 3, 2]  → cost 2
[1, 4, 3]  → cost 3
[2, 3, 4]  → cost 4
[1, 3, 10] → cost 10
```

**Step 2: Initialize DSU**
```
parent = [_, 1, 2, 3, 4]    (index 0 unused, islands are 1-4)
rank   = [0, 0, 0, 0, 0]
```

**Step 3: Process edges one by one**

```
Edge [1, 2, 1] (cost=1):
  find(1)=1, find(2)=2 → Different groups → ✅ ADD!
  union(1, 2): parent[2]=1
  totalCost = 1, edgesUsed = 1
  parent = [_, 1, 1, 3, 4]

       1     3     4
       |
       2

---

Edge [4, 3, 2] (cost=2):
  find(4)=4, find(3)=3 → Different groups → ✅ ADD!
  union(4, 3): parent[3]=4
  totalCost = 3, edgesUsed = 2
  parent = [_, 1, 1, 4, 4]

       1           4
       |           |
       2           3

---

Edge [1, 4, 3] (cost=3):
  find(1)=1, find(4)=4 → Different groups → ✅ ADD!
  union(1, 4): parent[4]=1
  totalCost = 6, edgesUsed = 3  → (3 edges = A-1 = 4-1) → DONE! 🎉
  parent = [_, 1, 1, 4, 1]

         1
        / \
       2   4
           |
           3

MST Total Cost = 6 ✅
```

**Edges [2,3,4] and [1,3,10] are never processed** because we already have n-1 = 3 edges.

---

## 11. Kruskal's with DSU — Complete Implementation

```javascript
// ==========================================
//  KRUSKAL'S ALGORITHM using DSU
// ==========================================

function kruskal(n, edges) {
    // STEP 1: Initialize DSU
    const parent = [];
    const rank = [];
    for (let i = 0; i <= n; i++) {
        parent[i] = i;
        rank[i] = 0;
    }

    // find with path compression
    function find(x) {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }

    // union with rank
    function union(x, y) {
        const rx = find(x), ry = find(y);
        if (rx === ry) return false;           // Same group = CYCLE!

        if (rank[rx] < rank[ry]) parent[rx] = ry;
        else if (rank[rx] > rank[ry]) parent[ry] = rx;
        else { parent[ry] = rx; rank[rx]++; }
        return true;                           // Merged successfully
    }

    // STEP 2: Sort edges by cost (ascending)
    edges.sort((a, b) => a[2] - b[2]);

    // STEP 3: Pick edges greedily
    let totalCost = 0;
    let edgesUsed = 0;

    for (const [u, v, cost] of edges) {
        if (union(u, v)) {         // No cycle → add edge
            totalCost += cost;
            edgesUsed++;
        }
        if (edgesUsed === n - 1) break;  // MST complete!
    }

    return totalCost;
}

// ---------- Test 1 ----------
const edges1 = [[1,2,1], [2,3,4], [1,4,3], [4,3,2], [1,3,10]];
console.log(kruskal(4, edges1)); // 6 ✅

// ---------- Test 2 ----------
const edges2 = [[1,2,1], [2,3,2], [3,4,4], [1,4,3]];
console.log(kruskal(4, edges2)); // 6 ✅
```

---

## 12. Cycle Detection Using DSU

One of the most important uses of DSU (especially in Kruskal's) is **detecting cycles**.

### The Logic:
```
When you try to connect node u and node v:
  - If find(u) === find(v)  →  They are ALREADY connected → Adding this edge = CYCLE! ❌
  - If find(u) !== find(v)  →  They are in different groups → Safe to connect ✅
```

### Example — Cycle Detection:

```
Edges: (1,2), (2,3), (3,1)

Step 1: union(1, 2)
  find(1)=1, find(2)=2 → Different → Merge ✅
  parent: [_,1,1,3]

Step 2: union(2, 3)
  find(2)=1, find(3)=3 → Different → Merge ✅
  parent: [_,1,1,1]

Step 3: union(3, 1)
  find(3)=1, find(1)=1 → SAME ROOT → CYCLE DETECTED! ❌
```

### JavaScript:
```javascript
function hasCycle(n, edges) {
    const parent = [];
    const rank = [];
    for (let i = 0; i <= n; i++) { parent[i] = i; rank[i] = 0; }

    function find(x) {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }

    function union(x, y) {
        const rx = find(x), ry = find(y);
        if (rx === ry) return false; // CYCLE!
        if (rank[rx] < rank[ry]) parent[rx] = ry;
        else if (rank[rx] > rank[ry]) parent[ry] = rx;
        else { parent[ry] = rx; rank[rx]++; }
        return true;
    }

    for (const [u, v] of edges) {
        if (!union(u, v)) {
            console.log(`Cycle detected when adding edge (${u}, ${v})`);
            return true;
        }
    }
    return false;
}

// Test
console.log(hasCycle(3, [[1,2], [2,3], [3,1]])); // Cycle detected! → true
console.log(hasCycle(3, [[1,2], [2,3]]));         // No cycle → false
```

---

## 13. Quick Summary Cheat Sheet

```
┌──────────────────────────────────────────────────────────────────┐
│                      DSU CHEAT SHEET                             │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  INIT:   parent[i] = i    (every element is its own root)        │
│          rank[i]   = 0    (all trees start flat)                 │
│                                                                  │
│  FIND:   Follow parent pointers → reach root                    │
│          + Path Compression: make all nodes point to root        │
│                                                                  │
│  UNION:  find roots of both elements                             │
│          Same root? → Already connected (cycle in Kruskal's)     │
│          Different? → Attach smaller tree under bigger one       │
│          + Union by Rank: keeps tree flat                        │
│                                                                  │
│  TIME:   Nearly O(1) per operation (with both optimizations)     │
│                                                                  │
│  IN KRUSKAL'S:                                                   │
│    1. Sort edges by cost                                         │
│    2. For each edge: union(u,v)                                  │
│       → true  = added to MST                                    │
│       → false = cycle, skip it                                   │
│    3. Stop at n-1 edges                                          │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 14. Common Interview Patterns Using DSU

| Problem | How DSU Helps |
|---|---|
| **Number of Connected Components** | Count nodes where `parent[i] === i` after all unions |
| **Detect Cycle in Undirected Graph** | `union()` returns `false` → cycle exists |
| **Kruskal's MST** | Use DSU to greedily pick cheapest non-cycle edges |
| **Accounts Merge (LeetCode 721)** | Union accounts with common emails |
| **Redundant Connection (LeetCode 684)** | The edge that causes `union()` to return `false` |
| **Number of Islands II (LeetCode 305)** | Union adjacent land cells as they appear |