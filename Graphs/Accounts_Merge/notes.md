### LeetCode 721: [Accounts Merge](https://leetcode.com/problems/accounts-merge/description/)

---
## Learning Notes:

-- Its simple but lengthy solution problem. Practise it multiple times
### Problem Statement

Given a list of `accounts` where each element `accounts[i]` is a list of strings, where the first element `accounts[i][0]` is a **name**, and the rest of the elements are **emails** representing emails of the account.

Now, we would like to **merge** these accounts. Two accounts definitely belong to the **same person** if there is some **common email** to both accounts. Note that even if two accounts have the same name, they may belong to **different people** as people could have the same name. A person can have any number of accounts initially, but all of their accounts definitely have the same name.

After merging the accounts, return the accounts in the following format: the first element of each account is the name, and the rest of the elements are emails **in sorted order**.

**Constraints:**

- `1 <= accounts.length <= 1000`
- `2 <= accounts[i].length <= 10`
- `1 <= accounts[i][j].length <= 30`
- `accounts[i][0]` consists of English letters
- `accounts[i][j]` (for `j > 0`) is a valid email

---

### Understanding the Problem

Imagine a scenario where a person has **multiple email accounts**, and they registered on different platforms using different combinations of their emails. We're given a list of these registrations, and we need to figure out which registrations belong to the **same person** by looking at **shared emails**.

**Key rules:**
- If two accounts share **even one email**, they belong to the **same person** — merge them.
- Same **name** does NOT mean same person. Only shared emails prove they're the same person.
- After merging, list all emails **sorted alphabetically**, with the person's name at the front.

**This is essentially a graph connectivity problem:**
- Each email is a **node**.
- Emails within the same account are **connected** (edges between them).
- We need to find all **connected components** — each component is one person's merged account.

---

### Building Intuition Using an Example

#### Example 1:

```
accounts = [
  ["John", "johnsmith@mail.com", "john_newyork@mail.com"],   // Account 0
  ["John", "johnsmith@mail.com", "john00@mail.com"],          // Account 1
  ["Mary", "mary@mail.com"],                                  // Account 2
  ["John", "johnnybravo@mail.com"]                            // Account 3
]
```

Let's figure out which accounts belong to the same person:

1. **Account 0** has emails: `johnsmith@mail.com`, `john_newyork@mail.com`
2. **Account 1** has emails: `johnsmith@mail.com`, `john00@mail.com`
3. **Account 0 and Account 1 share `johnsmith@mail.com`** → they belong to the **same John**!
4. So this John owns: `johnsmith@mail.com`, `john_newyork@mail.com`, `john00@mail.com`
5. **Account 2** (Mary) has no shared emails with anyone → stays separate.
6. **Account 3** (John) has `johnnybravo@mail.com` — no shared emails with Account 0 or 1 → this is a **different John**.

**Think of it as a graph:**

```
johnsmith@mail.com ---- john_newyork@mail.com
        |
john00@mail.com

mary@mail.com          johnnybravo@mail.com
(isolated)             (isolated)
```

There are **3 connected components**:
- Component 1: `{johnsmith, john_newyork, john00}` → John
- Component 2: `{mary}` → Mary
- Component 3: `{johnnybravo}` → John (different person!)

**After sorting emails in each component:**

```
Output: [
  ["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"],
  ["Mary", "mary@mail.com"],
  ["John", "johnnybravo@mail.com"]
]
```

**Key insight:** Finding connected components in a graph is exactly what **DFS/BFS** (brute force) and **Union-Find/DSU** (optimized) do. Both approaches:
1. Build connections between emails in the same account.
2. Find which emails are transitively connected.
3. Group them, sort, and prepend the name.

---

## Brute Force Approach — DFS on Graph (Recursive)

### Algorithm

1. **Build an adjacency list graph:**
   - For each account, treat emails as nodes.
   - Connect the **first email** to every other email in the same account (bidirectional edges).
   - Also maintain an `emailToName` map to remember which name each email belongs to.

2. **Find connected components using DFS:**
   - Keep a `visited` set.
   - For each unvisited email, start a DFS to collect all emails in that connected component.

3. **Build the result:**
   - Sort the emails in each component alphabetically.
   - Prepend the name (looked up from `emailToName`).

> **Why connect only to the first email?** Instead of connecting every pair of emails in an account (which would create many edges), we connect all emails to the first email — forming a **star shape**. This is sufficient because if email A connects to first, and email B connects to first, then A and B are in the same component. Fewer edges, same connectivity.

### Code

```js
var accountsMerge = function (accounts) {
    // Step 1: Build adjacency list graph
    const graph = new Map(); // email -> Set of connected emails
    const emailToName = new Map(); // email -> account name

    for (const account of accounts) {
        const name = account[0];
        const firstEmail = account[1];

        emailToName.set(firstEmail, name);
        if (!graph.has(firstEmail)) graph.set(firstEmail, new Set());

        for (let i = 2; i < account.length; i++) {
            const email = account[i];
            emailToName.set(email, name);
            if (!graph.has(email)) graph.set(email, new Set());

            // Connect first email with current email (bidirectional)
            graph.get(firstEmail).add(email);
            graph.get(email).add(firstEmail);
        }
    }

    // Step 2: DFS to find connected components
    const visited = new Set();
    const result = [];

    function dfs(email, component) {
        visited.add(email);
        component.push(email);

        for (const neighbor of graph.get(email)) {
            if (!visited.has(neighbor)) {
                dfs(neighbor, component);
            }
        }
    }

    // Step 3: Iterate over all emails, find connected components
    for (const email of graph.keys()) {
        if (visited.has(email)) continue;

        const component = [];
        dfs(email, component);

        component.sort();
        result.push([emailToName.get(email), ...component]);
    }

    return result;
};
```

### Line-by-Line Code Explanation

```js
var accountsMerge = function (accounts) {
```

- We define the function `accountsMerge` that takes `accounts` — a 2D array where each sub-array starts with a name followed by emails.

---

```js
    const graph = new Map();
    const emailToName = new Map();
```

- `graph`: An adjacency list where each key is an email (string) and its value is a `Set` of connected emails.
- `emailToName`: Maps each email to its owner's name. We need this later to build the result.

---

```js
    for (const account of accounts) {
        const name = account[0];
        const firstEmail = account[1];
```

- We iterate over every account. `name` is the first element, `firstEmail` is the second element (the first email in this account).

---

```js
        emailToName.set(firstEmail, name);
        if (!graph.has(firstEmail)) graph.set(firstEmail, new Set());
```

- We record the name for the first email and ensure it has an entry in the graph. This handles accounts with only one email (the inner loop won't run for them, but they still need to be in the graph).

---

```js
        for (let i = 2; i < account.length; i++) {
            const email = account[i];
            emailToName.set(email, name);
            if (!graph.has(email)) graph.set(email, new Set());
```

- Starting from index 2 (the second email onwards), we record each email's name and initialize its graph entry. We start at 2 because we already handled index 1 (`firstEmail`) above.

---

```js
            graph.get(firstEmail).add(email);
            graph.get(email).add(firstEmail);
```

- **Key line!** We create a bidirectional edge between `firstEmail` and the current `email`. This connects all emails in the same account through the first email (star topology). If two accounts share any email, their stars will overlap, linking them into the same connected component.

---

```js
    const visited = new Set();
    const result = [];
```

- `visited` tracks which emails we've already processed during DFS (prevents revisiting).
- `result` will hold our final merged accounts.

---

```js
    function dfs(email, component) {
        visited.add(email);
        component.push(email);
```

- The recursive DFS helper. When we visit an email, we mark it visited and add it to the current component (the collection of emails belonging to one person).

---

```js
        for (const neighbor of graph.get(email)) {
            if (!visited.has(neighbor)) {
                dfs(neighbor, component);
            }
        }
    }
```

- We explore all neighbors (connected emails) of the current email. For each unvisited neighbor, we recurse deeper. This ensures we find **all** transitively connected emails — even if they come from different accounts.

---

```js
    for (const email of graph.keys()) {
        if (visited.has(email)) continue;

        const component = [];
        dfs(email, component);
```

- We iterate over all emails in the graph. For each unvisited email, we start a new DFS to discover its entire connected component.

---

```js
        component.sort();
        result.push([emailToName.get(email), ...component]);
    }

    return result;
```

- After collecting all emails in a component, we sort them alphabetically, prepend the owner's name, and add to the result. Finally, we return all merged accounts.

---

### Dry Run

#### Example 1

```
accounts = [
  ["John", "johnsmith@mail.com", "john_newyork@mail.com"],   // Account 0
  ["John", "johnsmith@mail.com", "john00@mail.com"],          // Account 1
  ["Mary", "mary@mail.com"],                                  // Account 2
  ["John", "johnnybravo@mail.com"]                            // Account 3
]
```

**For readability, we'll abbreviate emails:**
- `js` = `johnsmith@mail.com`
- `jny` = `john_newyork@mail.com`
- `j00` = `john00@mail.com`
- `m` = `mary@mail.com`
- `jb` = `johnnybravo@mail.com`

---

**Phase 1: Build the Graph**

**Processing Account 0:** `["John", js, jny]`
- `name = "John"`, `firstEmail = js`
- `emailToName`: `{ js → "John" }`
- `graph`: `{ js → {} }`
- `i = 2`: `email = jny`
  - `emailToName`: `{ js → "John", jny → "John" }`
  - `graph`: `{ js → {jny}, jny → {js} }`

**Processing Account 1:** `["John", js, j00]`
- `name = "John"`, `firstEmail = js`
- `emailToName`: `{ js → "John", jny → "John" }` (js already exists, value stays same)
- `graph[js]` already exists
- `i = 2`: `email = j00`
  - `emailToName`: `{ js → "John", jny → "John", j00 → "John" }`
  - `graph`: `{ js → {jny, j00}, jny → {js}, j00 → {js} }`

**Processing Account 2:** `["Mary", m]`
- `name = "Mary"`, `firstEmail = m`
- `emailToName`: `{ ..., m → "Mary" }`
- `graph`: `{ ..., m → {} }`
- Inner loop doesn't run (only 1 email, `i = 2` but `account.length = 2`)

**Processing Account 3:** `["John", jb]`
- `name = "John"`, `firstEmail = jb`
- `emailToName`: `{ ..., jb → "John" }`
- `graph`: `{ ..., jb → {} }`
- Inner loop doesn't run (only 1 email)

**Final Graph:**

```
js  → {jny, j00}
jny → {js}
j00 → {js}
m   → {}
jb  → {}
```

```
js ---- jny
|
j00

m          jb
(alone)    (alone)
```

---

**Phase 2: DFS to Find Connected Components**

`visited = {}`

---

**Email `js`** — not visited → start DFS

**Call 1: `dfs(js, [])`**
- `visited = {js}`, `component = [js]`
- Neighbors of `js`: `{jny, j00}`
  - `jny` — not visited → recurse

**Call 2: `dfs(jny, [js])` (called from dfs(js))**
- `visited = {js, jny}`, `component = [js, jny]`
- Neighbors of `jny`: `{js}`
  - `js` — already visited → skip
- Return to Call 1

**Back in Call 1: `dfs(js, [js, jny])`**
- Next neighbor: `j00` — not visited → recurse

**Call 3: `dfs(j00, [js, jny])` (called from dfs(js))**
- `visited = {js, jny, j00}`, `component = [js, jny, j00]`
- Neighbors of `j00`: `{js}`
  - `js` — already visited → skip
- Return to Call 1

**Back in Call 1:** All neighbors processed. `component = [js, jny, j00]`

- Sort: `[j00, jny, js]` → `["john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"]`
- `result.push(["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"])` ✅

---

**Emails `jny`, `j00`** — already visited → skip

---

**Email `m`** — not visited → start DFS

**Call 4: `dfs(m, [])`**
- `visited = {js, jny, j00, m}`, `component = [m]`
- Neighbors of `m`: `{}` (empty) — no neighbors
- `component = [m]`

- Sort: `[m]` → `["mary@mail.com"]`
- `result.push(["Mary", "mary@mail.com"])` ✅

---

**Email `jb`** — not visited → start DFS

**Call 5: `dfs(jb, [])`**
- `visited = {js, jny, j00, m, jb}`, `component = [jb]`
- Neighbors of `jb`: `{}` (empty) — no neighbors
- `component = [jb]`

- Sort: `[jb]` → `["johnnybravo@mail.com"]`
- `result.push(["John", "johnnybravo@mail.com"])` ✅

---

**Final Result:**

```
[
  ["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"],
  ["Mary", "mary@mail.com"],
  ["John", "johnnybravo@mail.com"]
]
```

**Output matches expected!** ✅

---

#### Example 2

```
accounts = [
  ["Gabe",  "Gabe0@m.co", "Gabe3@m.co", "Gabe1@m.co"],   // Account 0
  ["Kevin", "Kevin3@m.co", "Kevin5@m.co", "Kevin0@m.co"],  // Account 1
  ["Ethan", "Ethan5@m.co", "Ethan4@m.co", "Ethan0@m.co"],  // Account 2
  ["Hanzo", "Hanzo3@m.co", "Hanzo1@m.co", "Hanzo0@m.co"],  // Account 3
  ["Fern",  "Fern5@m.co",  "Fern1@m.co",  "Fern0@m.co"],   // Account 4
  ["Gabe",  "Gabe0@m.co", "Gabe3@m.co", "Gabe1@m.co"]     // Account 5
]
```

**Abbreviations:** `G0 = Gabe0@m.co`, `G1 = Gabe1@m.co`, `G3 = Gabe3@m.co`, etc.

---

**Phase 1: Build the Graph**

| Account | firstEmail | Edges added | Graph update |
|---------|-----------|-------------|--------------|
| 0 (Gabe) | G0 | G0↔G3, G0↔G1 | `G0 → {G3, G1}, G3 → {G0}, G1 → {G0}` |
| 1 (Kevin) | K3 | K3↔K5, K3↔K0 | `K3 → {K5, K0}, K5 → {K3}, K0 → {K3}` |
| 2 (Ethan) | E5 | E5↔E4, E5↔E0 | `E5 → {E4, E0}, E4 → {E5}, E0 → {E5}` |
| 3 (Hanzo) | H3 | H3↔H1, H3↔H0 | `H3 → {H1, H0}, H1 → {H3}, H0 → {H3}` |
| 4 (Fern) | F5 | F5↔F1, F5↔F0 | `F5 → {F1, F0}, F1 → {F5}, F0 → {F5}` |
| 5 (Gabe) | G0 | G0↔G3 (already exists), G0↔G1 (already exists) | **No change** |

**Key observation:** Account 5 has the **exact same emails** as Account 0. The edges `G0↔G3` and `G0↔G1` already exist in the graph — the `Set` prevents duplicates. So Account 5 adds **nothing new**. Both accounts are already in the same connected component.

**Final graph: 5 independent star components** (one per person):

```
G0 — G3      K3 — K5      E5 — E4      H3 — H1      F5 — F1
|            |            |            |            |
G1           K0           E0           H0           F0
```

---

**Phase 2: DFS Connected Components**

Since each person's emails form a separate component, DFS finds 5 components:

| Component | DFS collects | Sorted | Result |
|-----------|-------------|--------|--------|
| 1 | G0, G3, G1 | G0, G1, G3 | `["Gabe", "Gabe0@m.co", "Gabe1@m.co", "Gabe3@m.co"]` |
| 2 | K3, K5, K0 | K0, K3, K5 | `["Kevin", "Kevin0@m.co", "Kevin3@m.co", "Kevin5@m.co"]` |
| 3 | E5, E4, E0 | E0, E4, E5 | `["Ethan", "Ethan0@m.co", "Ethan4@m.co", "Ethan5@m.co"]` |
| 4 | H3, H1, H0 | H0, H1, H3 | `["Hanzo", "Hanzo0@m.co", "Hanzo1@m.co", "Hanzo3@m.co"]` |
| 5 | F5, F1, F0 | F0, F1, F5 | `["Fern", "Fern0@m.co", "Fern1@m.co", "Fern5@m.co"]` |

**Output matches expected!** ✅

> **Note:** The order of accounts in the output may differ from the expected output, but LeetCode accepts any order of the outer array.

---

### Time and Space Complexity

**Time Complexity: O(N × K × log(N × K))**

- **N** = number of accounts, **K** = maximum emails per account.
- **Building the graph:** We iterate over all accounts and all emails → O(N × K).
- **DFS traversal:** Each email (node) is visited exactly once, and each edge is traversed once → O(N × K) total.
- **Sorting:** In the worst case, all emails belong to one component. Sorting N × K emails takes O(N × K × log(N × K)).
- The sorting step **dominates**, so total time = **O(N × K × log(N × K))**.

**Space Complexity: O(N × K)**

- **Graph (adjacency list):** Stores all emails as keys and their connections → O(N × K) for nodes, O(N × K) for edges (each email connects to at most one first email and vice versa).
- **emailToName map:** O(N × K) entries.
- **visited set:** O(N × K) entries.
- **Recursion stack:** In the worst case (all emails in one component, forming a chain), the call stack can go O(N × K) deep.
- Total: **O(N × K)**.

---

## Optimized Approach — Union-Find (DSU)

### Algorithm

Instead of building an explicit graph and running DFS, we use **Union-Find (Disjoint Set Union)** to directly merge emails:

1. **Initialize DSU** with emails as elements:
   - For each account, iterate over its emails.
   - If an email hasn't been seen before, create a new DSU entry (parent = self, rank = 0).
   - Record the email → name mapping.
   - **Union** the first email of the account with every other email in the same account.

2. **Group emails by root:**
   - After all unions, call `find()` on every email to get its root representative.
   - Group emails that share the same root — they belong to the same person.

3. **Build the result:**
   - For each group, sort the emails alphabetically and prepend the name.

> **Why is this better than DFS?** Union-Find avoids building an explicit adjacency list graph. It directly merges groups in near-O(1) time per operation (amortized) using **path compression** and **union by rank**. Less memory overhead, fewer data structures.

### Code

```js
var accountsMerge = function (accounts) {
    const parent = {};
    const rank = {};
    const emailToName = {};

    // Find with path compression
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Union by rank
    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);

        if (rootX === rootY) return;

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
    }

    // Step 1: Initialize DSU and union emails within each account
    for (const account of accounts) {
        const name = account[0];

        for (let i = 1; i < account.length; i++) {
            const email = account[i];

            if (!(email in parent)) {
                parent[email] = email;
                rank[email] = 0;
            }

            emailToName[email] = name;
            union(account[1], email);
        }
    }

    // Step 2: Group emails by their root representative
    const groups = {};

    for (const email in parent) {
        const root = find(email);
        if (!(root in groups)) groups[root] = [];
        groups[root].push(email);
    }

    // Step 3: Build result — sort emails, prepend name
    const result = [];

    for (const root in groups) {
        const emails = groups[root].sort();
        result.push([emailToName[root], ...emails]);
    }

    return result;
};
```

### Line-by-Line Code Explanation

```js
    const parent = {};
    const rank = {};
    const emailToName = {};
```

- `parent`: Maps each email to its parent in the DSU tree. Initially, every email is its own parent (self-loop = root).
- `rank`: Stores the rank (approximate tree height) for each email. Used to keep trees flat during unions.
- `emailToName`: Maps each email to the account owner's name.

---

```js
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
```

- **Find with path compression.** If `x` is not its own parent, recursively find the root and **flatten** the path — make `x` point directly to the root. This makes future `find()` calls nearly O(1).

---

```js
    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);

        if (rootX === rootY) return;
```

- Find the roots of `x` and `y`. If they're already in the same group (same root), do nothing — they're already merged.

---

```js
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
```

- **Union by rank.** Attach the shorter tree under the taller tree to keep the structure flat. If ranks are equal, pick one as the new root and increment its rank. This prevents the tree from growing tall, keeping `find()` fast.

---

```js
    for (const account of accounts) {
        const name = account[0];

        for (let i = 1; i < account.length; i++) {
            const email = account[i];

            if (!(email in parent)) {
                parent[email] = email;
                rank[email] = 0;
            }

            emailToName[email] = name;
            union(account[1], email);
        }
    }
```

- For each account, we iterate over all its emails (starting at index 1). If an email is new, we initialize it in the DSU (parent = self, rank = 0). We record its name. Then we **union it with the first email** of the account — this ensures all emails in the same account end up in the same group. When `i = 1`, we union `account[1]` with itself (no-op, same root).

---

```js
    const groups = {};

    for (const email in parent) {
        const root = find(email);
        if (!(root in groups)) groups[root] = [];
        groups[root].push(email);
    }
```

- After all unions, we iterate over every email and call `find()` to get its root. We group emails by their root — all emails with the same root belong to the same person.

---

```js
    const result = [];

    for (const root in groups) {
        const emails = groups[root].sort();
        result.push([emailToName[root], ...emails]);
    }

    return result;
```

- For each group, we sort the emails alphabetically, prepend the name (using `emailToName[root]` — the root email maps to the correct name), and add to the result.

---

### Dry Run

#### Example 1

```
accounts = [
  ["John", "johnsmith@mail.com", "john_newyork@mail.com"],   // Account 0
  ["John", "johnsmith@mail.com", "john00@mail.com"],          // Account 1
  ["Mary", "mary@mail.com"],                                  // Account 2
  ["John", "johnnybravo@mail.com"]                            // Account 3
]
```

**Abbreviations:** `js` = `johnsmith@mail.com`, `jny` = `john_newyork@mail.com`, `j00` = `john00@mail.com`, `m` = `mary@mail.com`, `jb` = `johnnybravo@mail.com`

---

**Processing Account 0:** `["John", js, jny]`

| i | email | New? | Action | parent | rank |
|---|-------|------|--------|--------|------|
| 1 | js | Yes | Init js. `union(js, js)` → same root → no-op | `{js: js}` | `{js: 0}` |
| 2 | jny | Yes | Init jny. `union(js, jny)` → roots js, jny differ → equal rank → `parent[jny] = js`, `rank[js]++` | `{js: js, jny: js}` | `{js: 1, jny: 0}` |

```
After Account 0:
    js (rank=1)
    |
    jny
```

---

**Processing Account 1:** `["John", js, j00]`

| i | email | New? | Action | parent | rank |
|---|-------|------|--------|--------|------|
| 1 | js | No | `union(js, js)` → same root → no-op | unchanged | unchanged |
| 2 | j00 | Yes | Init j00. `union(js, j00)` → roots js, j00 differ → `rank[js]=1 > rank[j00]=0` → `parent[j00] = js` | `{js: js, jny: js, j00: js}` | `{js: 1, jny: 0, j00: 0}` |

```
After Account 1:
    js (rank=1)
   / \
  jny  j00
```

---

**Processing Account 2:** `["Mary", m]`

| i | email | New? | Action | parent | rank |
|---|-------|------|--------|--------|------|
| 1 | m | Yes | Init m. `union(m, m)` → same root → no-op | `{..., m: m}` | `{..., m: 0}` |

---

**Processing Account 3:** `["John", jb]`

| i | email | New? | Action | parent | rank |
|---|-------|------|--------|--------|------|
| 1 | jb | Yes | Init jb. `union(jb, jb)` → same root → no-op | `{..., jb: jb}` | `{..., jb: 0}` |

---

**Final DSU State:**

```
parent = { js: js, jny: js, j00: js, m: m, jb: jb }
rank   = { js: 1,  jny: 0,  j00: 0,  m: 0, jb: 0 }

    js (rank=1)       m        jb
   / \
  jny  j00
```

---

**Grouping Phase:**

| email | find(email) → root | groups |
|-------|--------------------|--------|
| js | js | `{ js: [js] }` |
| jny | js (parent[jny]=js) | `{ js: [js, jny] }` |
| j00 | js (parent[j00]=js) | `{ js: [js, jny, j00] }` |
| m | m | `{ js: [js, jny, j00], m: [m] }` |
| jb | jb | `{ js: [js, jny, j00], m: [m], jb: [jb] }` |

---

**Building Result:**

| Root | Emails (sorted) | Result entry |
|------|-----------------|--------------|
| js | `[j00, jny, js]` | `["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"]` |
| m | `[m]` | `["Mary", "mary@mail.com"]` |
| jb | `[jb]` | `["John", "johnnybravo@mail.com"]` |

**Output matches expected!** ✅

---

#### Example 2

```
accounts = [
  ["Gabe",  "Gabe0@m.co", "Gabe3@m.co", "Gabe1@m.co"],   // Account 0
  ["Kevin", "Kevin3@m.co", "Kevin5@m.co", "Kevin0@m.co"],  // Account 1
  ["Ethan", "Ethan5@m.co", "Ethan4@m.co", "Ethan0@m.co"],  // Account 2
  ["Hanzo", "Hanzo3@m.co", "Hanzo1@m.co", "Hanzo0@m.co"],  // Account 3
  ["Fern",  "Fern5@m.co",  "Fern1@m.co",  "Fern0@m.co"],   // Account 4
  ["Gabe",  "Gabe0@m.co", "Gabe3@m.co", "Gabe1@m.co"]     // Account 5
]
```

**Abbreviations:** `G0 = Gabe0@m.co`, `G1 = Gabe1@m.co`, `G3 = Gabe3@m.co`, etc.

---

**Processing Accounts 0–4** (each person has 3 unique emails, no overlap):

| Account | Unions | DSU tree after |
|---------|--------|----------------|
| 0 (Gabe) | `union(G0,G0)` no-op, `union(G0,G3)` → `parent[G3]=G0`, `union(G0,G1)` → `parent[G1]=G0` | `G0(rank=1) → {G3, G1}` |
| 1 (Kevin) | `union(K3,K3)` no-op, `union(K3,K5)` → `parent[K5]=K3`, `union(K3,K0)` → `parent[K0]=K3` | `K3(rank=1) → {K5, K0}` |
| 2 (Ethan) | `union(E5,E5)` no-op, `union(E5,E4)` → `parent[E4]=E5`, `union(E5,E0)` → `parent[E0]=E5` | `E5(rank=1) → {E4, E0}` |
| 3 (Hanzo) | `union(H3,H3)` no-op, `union(H3,H1)` → `parent[H1]=H3`, `union(H3,H0)` → `parent[H0]=H3` | `H3(rank=1) → {H1, H0}` |
| 4 (Fern) | `union(F5,F5)` no-op, `union(F5,F1)` → `parent[F1]=F5`, `union(F5,F0)` → `parent[F0]=F5` | `F5(rank=1) → {F1, F0}` |

---

**Processing Account 5:** `["Gabe", G0, G3, G1]` — **same emails as Account 0!**

| i | email | New? | Action |
|---|-------|------|--------|
| 1 | G0 | No (already exists) | `union(G0, G0)` → same root → **no-op** |
| 2 | G3 | No (already exists) | `union(G0, G3)` → `find(G0)=G0`, `find(G3)=G0` → same root → **no-op** |
| 3 | G1 | No (already exists) | `union(G0, G1)` → `find(G0)=G0`, `find(G1)=G0` → same root → **no-op** |

**Account 5 causes NO changes** — all emails are already unioned from Account 0. This is the beauty of Union-Find: duplicate accounts are handled automatically.

---

**Grouping Phase:**

Each person's emails share the same root:

| Root | Emails grouped | Sorted |
|------|---------------|--------|
| G0 | G0, G3, G1 | `Gabe0@m.co, Gabe1@m.co, Gabe3@m.co` |
| K3 | K3, K5, K0 | `Kevin0@m.co, Kevin3@m.co, Kevin5@m.co` |
| E5 | E5, E4, E0 | `Ethan0@m.co, Ethan4@m.co, Ethan5@m.co` |
| H3 | H3, H1, H0 | `Hanzo0@m.co, Hanzo1@m.co, Hanzo3@m.co` |
| F5 | F5, F1, F0 | `Fern0@m.co, Fern1@m.co, Fern5@m.co` |

**Final Result:**

```
[
  ["Gabe",  "Gabe0@m.co",  "Gabe1@m.co",  "Gabe3@m.co"],
  ["Kevin", "Kevin0@m.co", "Kevin3@m.co", "Kevin5@m.co"],
  ["Ethan", "Ethan0@m.co", "Ethan4@m.co", "Ethan5@m.co"],
  ["Hanzo", "Hanzo0@m.co", "Hanzo1@m.co", "Hanzo3@m.co"],
  ["Fern",  "Fern0@m.co",  "Fern1@m.co",  "Fern5@m.co"]
]
```

**Output matches expected!** ✅

---

### Time and Space Complexity

**Time Complexity: O(N × K × log(N × K))**

- **N** = number of accounts, **K** = maximum emails per account.
- **DSU operations:** We perform at most N × K `union()` and `find()` calls. With path compression + union by rank, each operation is **O(α(N × K))** amortized, where α is the inverse Ackermann function (practically constant, ≤ 4 for any real input). So all DSU operations total **O(N × K × α(N × K)) ≈ O(N × K)**.
- **Grouping:** We iterate over all emails and call `find()` once each → O(N × K).
- **Sorting:** In the worst case, all emails belong to one group. Sorting N × K emails takes **O(N × K × log(N × K))**.
- The sorting step **dominates**, so total time = **O(N × K × log(N × K))**.

**Space Complexity: O(N × K)**

- `parent` and `rank` maps: O(N × K) entries (one per unique email).
- `emailToName` map: O(N × K) entries.
- `groups` map: O(N × K) total entries across all groups.
- **No adjacency list graph** needed — this is the space advantage over the DFS approach.
- Total: **O(N × K)**.

---

## Comparison Table

| Aspect | Brute Force (DFS on Graph) | Optimized (Union-Find / DSU) |
|--------|---------------------------|------------------------------|
| **Approach** | Build explicit graph + DFS connected components | Direct merging with Union-Find |
| **Data Structures** | Adjacency list (Map of Sets) + visited Set + recursion stack | parent/rank objects + emailToName object |
| **Graph Construction** | Explicit adjacency list built | No explicit graph needed |
| **Time Complexity** | O(N × K × log(N × K)) | O(N × K × log(N × K)) |
| **Space Complexity** | O(N × K) — graph + visited + stack | O(N × K) — parent + rank + emailToName |
| **Merge Operation** | Implicit via graph edges + DFS traversal | Explicit `union()` — near O(1) amortized |
| **Code Complexity** | More code (graph building + DFS function) | Less code (DSU is self-contained) |
| **Stack Overflow Risk** | ⚠️ Yes (recursive DFS on large components) | ⚠️ Yes (recursive `find()`, but path compression keeps depth tiny) |
| **When to Use** | When you want to visualize the graph structure | Classic choice for "merge groups" problems |

> **Note:** Both approaches have the **same asymptotic complexity** — the sorting step dominates in both cases. The Union-Find approach is preferred in practice because:
> 1. It avoids building an explicit graph (less overhead).
> 2. The `union()` operation is nearly O(1) per call.
> 3. It's the **canonical pattern** for problems involving merging/grouping — mastering it helps with many similar problems (e.g., Number of Islands, Redundant Connection, Kruskal's MST).
