### [Leetcode 134. Gas Station](https://leetcode.com/problems/gas-station/description/)

---

### Problem Statement

There are `n` gas stations along a circular route, where the amount of gas at the `i`th station is `gas[i]`.

You have a car with an unlimited gas tank and it costs `cost[i]` of gas to travel from the `i`th station to its next station `(i + 1)`th. You begin the journey with an empty tank at one of the gas stations.

Given two integer arrays `gas` and `cost`, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return `-1`. If there exists a solution, it is **guaranteed** to be **unique**.

**Constraints:**
- `n == gas.length == cost.length`
- `1 <= n <= 10^5`
- `0 <= gas[i], cost[i] <= 10^4`

---

### Understanding the Problem

Imagine you have a **circular road** with gas stations at every stop. At each station you **gain** some fuel (`gas[i]`), and traveling to the **next** station **uses** some fuel (`cost[i]`). You start with an **empty tank**.

Your job: find a station to start at so that you can drive all the way around the circle **without ever running out of fuel**. If no such starting point exists, return `-1`.

Key things to notice:
1. The route is **circular** — after the last station, you loop back to the first.
2. At each station you pick up `gas[i]` fuel, then spend `cost[i]` fuel to move to the next station. The **net gain** at station `i` is `gas[i] - cost[i]`.
3. Your tank **cannot go negative** at any point during the trip.
4. If a solution exists, it is **unique**.

---

### Building Intuition Using an Example

Let's take `gas = [1, 2, 3, 4, 5]` and `cost = [3, 4, 5, 1, 2]`.

First, let's compute the **net gain** at each station (`gas[i] - cost[i]`):

```
Station:    0       1       2       3       4
gas:        1       2       3       4       5
cost:       3       4       5       1       2
net:       -2      -2      -2      +3      +3
```

Total net = `-2 + (-2) + (-2) + 3 + 3 = 0`. Since the total is `≥ 0`, a solution **must** exist.

Now let's try starting from different stations:

```
Start at 0: tank = 0 → +(-2) = -2  ❌  Ran out immediately!
Start at 1: tank = 0 → +(-2) = -2  ❌  Ran out immediately!
Start at 2: tank = 0 → +(-2) = -2  ❌  Ran out immediately!
Start at 3: tank = 0 → +3 = 3 → +3 = 6 → +(-2) = 4 → +(-2) = 2 → +(-2) = 0  ✅  Made it!
```

Starting at station 3 works! The answer is `3`.

**Brute Force Idea:** Try every station as a starting point. For each one, simulate the full trip around the circuit. If the tank never goes negative, that's the answer. This takes `O(N²)` time.

**Optimized Idea:** If we start at station `s` and run out of fuel at station `f`, then **no station between `s` and `f` can be a valid starting point** (they'd all fail even earlier since they accumulate the same deficit). So we can jump our starting candidate directly to `f + 1`. Combined with checking if the total gas is enough, this gives us an `O(N)` solution in a single pass.

---

### Brute Force Approach — Try Every Starting Station

#### Algorithm Steps

1. For each station `i` from `0` to `n-1`, treat it as the starting station.
2. Simulate the trip: start with `tank = 0`, visit all `n` stations in circular order.
3. At each station `j`, add `gas[j]` to the tank, then subtract `cost[j]`.
4. If the tank ever goes negative, this starting station doesn't work — break and try the next one.
5. If you complete the full circle without the tank going negative, return `i`.
6. If no station works, return `-1`.

#### Code

```js
var canCompleteCircuit = function(gas, cost) {
    const n = gas.length;

    for (let i = 0; i < n; i++) {
        let tank = 0;
        let canComplete = true;

        for (let j = 0; j < n; j++) {
            const station = (i + j) % n;
            tank += gas[station] - cost[station];

            if (tank < 0) {
                canComplete = false;
                break;
            }
        }

        if (canComplete) {
            return i;
        }
    }

    return -1;
};
```

#### Line-by-Line Code Explanation

```js
var canCompleteCircuit = function(gas, cost) {
```
- Define the main function taking the `gas` and `cost` arrays.

```js
    const n = gas.length;
```
- Store the number of stations.

```js
    for (let i = 0; i < n; i++) {
```
- Outer loop: try each station `i` as a potential starting point.

```js
        let tank = 0;
```
- Start with an empty tank for this attempt.

```js
        let canComplete = true;
```
- Assume we can complete the circuit from station `i`. We'll set it to `false` if we run out of fuel.

```js
        for (let j = 0; j < n; j++) {
```
- Inner loop: visit all `n` stations starting from station `i`.

```js
            const station = (i + j) % n;
```
- Calculate the actual station index in circular order. `(i + j) % n` wraps around after the last station. For example, if `i = 3` and `n = 5`, the stations visited in order are `3, 4, 0, 1, 2`.

```js
            tank += gas[station] - cost[station];
```
- At this station, pick up `gas[station]` fuel and spend `cost[station]` fuel to travel to the next station. The net change is `gas[station] - cost[station]`.

```js
            if (tank < 0) {
                canComplete = false;
                break;
            }
```
- If the tank goes negative, we ran out of fuel. This starting station doesn't work. Break out of the inner loop.

```js
        }
```
- End of inner loop.

```js
        if (canComplete) {
            return i;
        }
```
- If we completed the full circle without running out, return this starting station `i`.

```js
    }
```
- End of outer loop.

```js
    return -1;
};
```
- If no starting station worked, return `-1`.

---

#### Dry Run — Brute Force

##### Example 1: `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`
`n = 5`

**Try `i = 0` (start at station 0):**

| `j` | `station` | `gas[s]` | `cost[s]` | `tank` change | `tank` | Status |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 3 | +1 − 3 = −2 | −2 | ❌ `tank < 0` → break |

Failed! Move to `i = 1`.

**Try `i = 1` (start at station 1):**

| `j` | `station` | `gas[s]` | `cost[s]` | `tank` change | `tank` | Status |
|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 4 | +2 − 4 = −2 | −2 | ❌ `tank < 0` → break |

Failed! Move to `i = 2`.

**Try `i = 2` (start at station 2):**

| `j` | `station` | `gas[s]` | `cost[s]` | `tank` change | `tank` | Status |
|---|---|---|---|---|---|---|
| 0 | 2 | 3 | 5 | +3 − 5 = −2 | −2 | ❌ `tank < 0` → break |

Failed! Move to `i = 3`.

**Try `i = 3` (start at station 3):**

| `j` | `station` | `gas[s]` | `cost[s]` | `tank` change | `tank` | Status |
|---|---|---|---|---|---|---|
| 0 | 3 | 4 | 1 | +4 − 1 = +3 | 3 | ✅ |
| 1 | 4 | 5 | 2 | +5 − 2 = +3 | 6 | ✅ |
| 2 | 0 | 1 | 3 | +1 − 3 = −2 | 4 | ✅ |
| 3 | 1 | 2 | 4 | +2 − 4 = −2 | 2 | ✅ |
| 4 | 2 | 3 | 5 | +3 − 5 = −2 | 0 | ✅ |

`canComplete = true` → **return `3`** ✅

##### Example 2: `gas = [2, 3, 4]`, `cost = [3, 4, 3]`
`n = 3`

Total gas = `2 + 3 + 4 = 9`, Total cost = `3 + 4 + 3 = 10`. Total gas < Total cost, so it's **impossible**.

**Try `i = 0`:**

| `j` | `station` | `tank` change | `tank` | Status |
|---|---|---|---|---|
| 0 | 0 | 2 − 3 = −1 | −1 | ❌ break |

**Try `i = 1`:**

| `j` | `station` | `tank` change | `tank` | Status |
|---|---|---|---|---|
| 0 | 1 | 3 − 4 = −1 | −1 | ❌ break |

**Try `i = 2`:**

| `j` | `station` | `tank` change | `tank` | Status |
|---|---|---|---|---|
| 0 | 2 | 4 − 3 = +1 | 1 | ✅ |
| 1 | 0 | 2 − 3 = −1 | 0 | ✅ |
| 2 | 1 | 3 − 4 = −1 | −1 | ❌ break |

No station works → **return `-1`** ✅

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N²)** | For each of the `N` starting stations (outer loop), we potentially visit all `N` stations (inner loop). Worst case: `N × N = O(N²)`. |
| **Space** | **O(1)** | We only use a few variables (`tank`, `canComplete`, `station`). No additional data structures. |

---

### Optimized Approach — Greedy Single Pass

#### The Key Insight

There are two crucial observations:

1. **Total gas check:** If the total gas across all stations is less than the total cost, it's impossible to complete the circuit. If `totalGas >= totalCost`, a solution is **guaranteed** to exist.

2. **Skipping invalid starts:** If you start at station `s` and your tank first goes negative at station `f`, then **no station between `s` and `f`** (inclusive) can be a valid starting point. Why? Because when you arrived at any station between `s` and `f`, you had **some positive fuel** in your tank. Even with that extra fuel you couldn't make it past `f`. So starting at those intermediate stations with **zero fuel** would certainly fail even earlier. Therefore, the next candidate is `f + 1`.

This means we can find the answer in a **single pass**!

#### Beginner-Friendly Explanation — Breaking It Down Step by Step

If the above felt abstract, let's slow down and build the idea from scratch.

##### 🚌 Real-World Analogy: The Bus Route

Imagine you're a bus driver on a circular route with 5 bus stops. At each stop, some passengers **get on** (that's your fuel = `gas[i]`) and some passengers **get off** (that's your fuel cost = `cost[i]`). You start with **zero passengers** (empty tank).

Your goal: find a stop to begin your route from so that **at no point during the trip do you have negative passengers on the bus** (your tank never goes below zero).

If you start at Stop 0 and by the time you reach Stop 2 your bus is empty (tank < 0), it means:
- Stop 0 wasn't a good starting point.
- But also, **Stop 1 isn't worth trying either!** Why? Because when you passed through Stop 1, you already had some passengers from Stop 0. Even with those extra passengers you still ended up empty at Stop 2. So if you started fresh at Stop 1 with zero passengers, you'd run out even sooner.

That's the entire greedy trick. Let's see it visually.

##### 🔍 Visual Walkthrough of the Skipping Logic

Take `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`:

```
net gain at each station = gas[i] - cost[i]:

Station:   0     1     2     3     4
net:      -2    -2    -2    +3    +3

Step 1: Start at station 0 (startStation = 0)
         ─────────────────
         Station 0: tank = 0 + (-2) = -2  💀 tank < 0!
         
         ❌ Station 0 failed. But we also know station 0 can't
            be the answer, so move startStation → 1.

Step 2: Start at station 1 (startStation = 1)
         ─────────────────
         Station 1: tank = 0 + (-2) = -2  💀 tank < 0!
         
         ❌ Station 1 failed too. Move startStation → 2.

Step 3: Start at station 2 (startStation = 2)
         ─────────────────
         Station 2: tank = 0 + (-2) = -2  💀 tank < 0!
         
         ❌ Station 2 failed. Move startStation → 3.

Step 4: Start at station 3 (startStation = 3)
         ─────────────────
         Station 3: tank = 0 + 3 = 3  ✅ tank is fine!
         Station 4: tank = 3 + 3 = 6  ✅ tank is fine!
         
         We finished the loop! startStation = 3 is our candidate.
```

But wait — we only checked stations 3 → 4. What about the **second half** of the circle (stations 0, 1, 2)? How do we know station 3 can survive those too?

That's where `totalTank` comes in!

##### 🧮 Why Two Variables? (`totalTank` vs `currentTank`)

This is the part that confuses most beginners. Let's understand the **role of each variable**:

| Variable | What it tracks | Purpose |
|---|---|---|
| `currentTank` | Fuel accumulated since the **current candidate** start station | Tells us "can we keep going from the current start?" If it goes negative → reset and try the next station. |
| `totalTank` | Fuel accumulated across **ALL** stations (never resets) | Tells us "is a solution even possible?" If total gas ≥ total cost, then a solution **must** exist. |

Think of it this way:
- `currentTank` is like a **local test** — "is this particular starting station working so far?"
- `totalTank` is like a **global check** — "does the entire circuit have enough fuel in total?"

##### 🤔 Why Does This Single Pass Work?

Here's the logic in plain English:

1. We scan left to right, trying station 0 first. If we run out of fuel, we skip to the next station.
2. Each time `currentTank` goes negative, **every station from the old start up to the current one is eliminated** as a candidate. We jump ahead.
3. By the time the loop ends, `startStation` holds the **last candidate** that never caused `currentTank` to go negative.
4. But we've only verified this candidate for the stations **after** it (stations `startStation` to `n-1`). What about the stations **before** it (stations `0` to `startStation-1`)?
5. **That's what `totalTank` tells us!** If `totalTank >= 0`, it means the surplus fuel from the second half of the journey (stations `startStation` to `n-1`) is enough to cover the deficit from the first half (stations `0` to `startStation-1`). So the candidate **will** survive the full circle.

```
Stations:    [   DEFICIT ZONE   ] [   SURPLUS ZONE   ]
              0  1  ...  start-1   start  ...  n-1
              ← these lose fuel →  ← these gain fuel →

If totalTank ≥ 0, the surplus zone has ENOUGH extra fuel
to cover the deficit zone. So starting from "start" works!
```

If `totalTank < 0`, there simply isn't enough total fuel, and no starting station can possibly work → return `-1`.

#### Algorithm Steps

1. Initialize `totalTank = 0`, `currentTank = 0`, and `startStation = 0`.
2. Loop through each station `i` from `0` to `n-1`:
   - Add `gas[i] - cost[i]` to both `totalTank` and `currentTank`.
   - If `currentTank < 0`, it means we can't reach station `i+1` from `startStation`. So:
     - Set `startStation = i + 1` (next candidate).
     - Reset `currentTank = 0` (start fresh).
3. After the loop, if `totalTank >= 0`, return `startStation`. Otherwise return `-1`.

#### Code

```js
var canCompleteCircuit = function(gas, cost) {
    const n = gas.length;
    let totalTank = 0;
    let currentTank = 0;
    let startStation = 0;

    for (let i = 0; i < n; i++) {
        const net = gas[i] - cost[i];
        totalTank += net;
        currentTank += net;

        if (currentTank < 0) {
            startStation = i + 1;
            currentTank = 0;
        }
    }

    return totalTank >= 0 ? startStation : -1;
};
```

#### Line-by-Line Code Explanation

```js
var canCompleteCircuit = function(gas, cost) {
```
- Define the main function taking `gas` and `cost` arrays.

```js
    const n = gas.length;
```
- Store the number of stations.

```js
    let totalTank = 0;
```
- `totalTank` tracks the **overall** net fuel across all stations. At the end, if this is negative, no solution exists.

```js
    let currentTank = 0;
```
- `currentTank` tracks the fuel accumulated since the **current candidate** starting station. If this goes negative, the current candidate is invalid.

```js
    let startStation = 0;
```
- `startStation` is our current best guess for the answer. We start by guessing station `0`.

```js
    for (let i = 0; i < n; i++) {
```
- Loop through every station exactly once.

```js
        const net = gas[i] - cost[i];
```
- Compute the net fuel gain at station `i`. Positive means we gain more than we spend; negative means we spend more than we gain.

```js
        totalTank += net;
```
- Add the net to the overall total. This tells us whether completing the circuit is possible at all.

```js
        currentTank += net;
```
- Add the net to the current tank. This simulates driving from `startStation` to station `i`.

```js
        if (currentTank < 0) {
```
- If the current tank goes negative, we can't reach the next station from `startStation`.

```js
            startStation = i + 1;
```
- Set the next candidate starting station to `i + 1`. We skip all stations from the old `startStation` through `i` because they would all fail (the greedy insight).

```js
            currentTank = 0;
```
- Reset the tank to `0` since we're starting fresh from the new candidate.

```js
        }
    }
```
- End of the loop.

```js
    return totalTank >= 0 ? startStation : -1;
};
```
- If the total gas across all stations is enough (`totalTank >= 0`), then `startStation` is guaranteed to be the answer. Otherwise, return `-1`.

---

#### Dry Run — Optimized

##### Example 1: `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`
`n = 5`

| `i` | `gas[i]` | `cost[i]` | `net` | `totalTank` | `currentTank` | `currentTank < 0?` | `startStation` | Reasoning |
|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 3 | −2 | −2 | −2 | ✅ Yes | → **1** | Can't start at 0. Tank goes negative. Reset, try station 1. |
| 1 | 2 | 4 | −2 | −4 | −2 | ✅ Yes | → **2** | Can't start at 1 either. Reset, try station 2. |
| 2 | 3 | 5 | −2 | −6 | −2 | ✅ Yes | → **3** | Can't start at 2. Reset, try station 3. |
| 3 | 4 | 1 | +3 | −3 | 3 | ❌ No | 3 | Gain +3 fuel. Tank is healthy. Keep going. |
| 4 | 5 | 2 | +3 | 0 | 6 | ❌ No | 3 | Gain +3 more. Tank is very healthy. |

After loop: `totalTank = 0 >= 0` → **return `startStation = 3`** ✅

##### Example 2: `gas = [2, 3, 4]`, `cost = [3, 4, 3]`
`n = 3`

| `i` | `gas[i]` | `cost[i]` | `net` | `totalTank` | `currentTank` | `currentTank < 0?` | `startStation` | Reasoning |
|---|---|---|---|---|---|---|---|---|
| 0 | 2 | 3 | −1 | −1 | −1 | ✅ Yes | → **1** | Can't start at 0. Reset, try station 1. |
| 1 | 3 | 4 | −1 | −2 | −1 | ✅ Yes | → **2** | Can't start at 1. Reset, try station 2. |
| 2 | 4 | 3 | +1 | −1 | 1 | ❌ No | 2 | Gain +1. Tank looks fine from here. |

After loop: `totalTank = -1 < 0` → **return `-1`** ✅

Even though station 2 looked promising locally, the total gas isn't enough to cover the total cost, so it's impossible.

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We make exactly one pass through the array. Each station is visited once, with `O(1)` work per station. Total: `O(N)`. |
| **Space** | **O(1)** | We only use three variables (`totalTank`, `currentTank`, `startStation`). No additional arrays or data structures. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force | Optimized (Greedy) |
|---|---|---|
| **Time** | O(N²) | **O(N)** ✅ |
| **Space** | O(1) | **O(1)** ✅ |
| **Approach** | Try every station as a starting point and simulate the full trip for each. | Single pass: use greedy skipping to eliminate invalid start candidates, and total-gas check for feasibility. |
| **Efficiency** | Redundant work — re-simulates overlapping segments of the circular route. | Elegant — each station is visited exactly once. Invalid ranges are skipped entirely. |
| **Key Insight** | None — pure brute force. | If you can't reach station `f` from station `s`, no station between `s` and `f` works either. |
