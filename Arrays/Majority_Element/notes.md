### [Leetcode 169. Majority Element](https://leetcode.com/problems/majority-element/description/)

---

### Problem Statement

Given an array `nums` of size `n`, return the **majority element**.

The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element **always exists** in the array.

**Constraints:**
- `n == nums.length`
- `1 <= n <= 5 * 10^4`
- `-10^9 <= nums[i] <= 10^9`

**Follow-up:** Could you solve the problem in linear time and in `O(1)` space?

---

### Understanding the Problem

Imagine you have a bag of colored balls. One color appears **more than half the time**. Your job is to figure out which color that is.

For example, if the bag has 7 balls — `[2, 2, 1, 1, 1, 2, 2]` — more than half means more than `⌊7/2⌋ = 3` times. The number `2` appears 4 times, which is more than 3, so `2` is the majority element.

Key points:
1. The majority element is **guaranteed** to exist — we don't need to handle the "no majority" case.
2. "More than `⌊n/2⌋`" means it appears **strictly more** than half the array. This is a very strong condition — it means if you pick any random element, there's more than a 50% chance it's the majority element.

---

### Building Intuition Using an Example

Let's take `nums = [2, 2, 1, 1, 1, 2, 2]` and think about how to find the majority element.

```
Array:  [2, 2, 1, 1, 1, 2, 2]
         ^  ^              ^  ^   → 2 appears 4 times
               ^  ^  ^           → 1 appears 3 times

n = 7, ⌊n/2⌋ = 3
2 appears 4 times > 3  ✅ → 2 is the majority element
1 appears 3 times = 3  ❌ → not strictly greater than 3
```

**Brute force idea:** The most straightforward approach is to **count how many times each element appears** using a hashmap. Whichever element has a count greater than `⌊n/2⌋`, that's our answer.

```
freq = {}
Process 2 → freq = {2: 1}
Process 2 → freq = {2: 2}
Process 1 → freq = {2: 2, 1: 1}
Process 1 → freq = {2: 2, 1: 2}
Process 1 → freq = {2: 2, 1: 3}
Process 2 → freq = {2: 3, 1: 3}
Process 2 → freq = {2: 4, 1: 3}   → 4 > 3 → return 2
```

**Optimized idea (Boyer-Moore Voting):** Think of it like an election. Walk through the array and keep a `candidate` and a `count`. When you see the candidate, vote FOR it (`count++`). When you see something else, vote AGAINST it (`count--`). If count drops to 0, pick a new candidate. The majority element will always survive because it has more than half the votes.

```
Process 2 → candidate=2, count=1
Process 2 → candidate=2, count=2
Process 1 → candidate=2, count=1  (1 cancels one 2)
Process 1 → candidate=2, count=0  (1 cancels one 2)
Process 1 → candidate=1, count=1  (new candidate!)
Process 2 → candidate=1, count=0  (2 cancels one 1)
Process 2 → candidate=2, count=1  (new candidate!)

Result: candidate = 2 ✅
```

---

### Brute Force Approach — Hashmap Counting

#### Algorithm Steps

1. Create a **frequency map** (object/hashmap) to count occurrences of each number.
2. Calculate the threshold: `⌊n / 2⌋`.
3. Iterate through the array. For each element:
   - Increment its count in the frequency map.
   - If the count **exceeds** `⌊n / 2⌋`, immediately return that element.

> **Why return early?** Since the majority element appears more than half the time, we're guaranteed to hit it and exceed the threshold before finishing the loop. No need to count everything first.

#### Code

```js
var majorityElement = function (nums) {
    const n = nums.length;
    const freq = {};
    const threshold = Math.floor(n / 2);

    for (const num of nums) {
        freq[num] = (freq[num] || 0) + 1;

        if (freq[num] > threshold) {
            return num;
        }
    }
};
```

#### Line-by-Line Code Explanation

```js
var majorityElement = function (nums) {
```
- Define the function that takes an array `nums`.

```js
    const n = nums.length;
```
- Store the total length of the array. We need this to calculate the threshold.

```js
    const freq = {};
```
- Create an empty object to store the frequency (count) of each number.

```js
    const threshold = Math.floor(n / 2);
```
- Calculate `⌊n / 2⌋`. An element must appear **more** than this many times to be the majority element.

```js
    for (const num of nums) {
```
- Iterate through every number in the array.

```js
        freq[num] = (freq[num] || 0) + 1;
```
- If `freq[num]` doesn't exist yet, default to `0`, then add `1`. This increments the count for the current number.

```js
        if (freq[num] > threshold) {
            return num;
        }
```
- After incrementing, check if this number's count has exceeded the threshold. If yes, we've found the majority element — return it immediately.

```js
    }
};
```
- Close the loop and function. Since the problem guarantees a majority element exists, we'll always return inside the loop.

---

#### Dry Run — Brute Force

##### Example 1: `nums = [3, 2, 3]`

`n = 3`, `threshold = ⌊3/2⌋ = 1`

| Step | num | freq[num] before | freq[num] after | freq[num] > 1? | Action |
|------|-----|-----------------|----------------|----------------|--------|
| 1 | 3 | 0 | 1 | 1 > 1? **No** | Continue |
| 2 | 2 | 0 | 1 | 1 > 1? **No** | Continue |
| 3 | 3 | 1 | 2 | 2 > 1? **Yes** | **Return 3** ✅ |

**Result: `3`** ✅

---

##### Example 2: `nums = [2, 2, 1, 1, 1, 2, 2]`

`n = 7`, `threshold = ⌊7/2⌋ = 3`

| Step | num | freq[num] before | freq[num] after | freq after all | freq[num] > 3? | Action |
|------|-----|-----------------|----------------|---------------|----------------|--------|
| 1 | 2 | 0 | 1 | `{2: 1}` | 1 > 3? **No** | Continue |
| 2 | 2 | 1 | 2 | `{2: 2}` | 2 > 3? **No** | Continue |
| 3 | 1 | 0 | 1 | `{2: 2, 1: 1}` | 1 > 3? **No** | Continue |
| 4 | 1 | 1 | 2 | `{2: 2, 1: 2}` | 2 > 3? **No** | Continue |
| 5 | 1 | 2 | 3 | `{2: 2, 1: 3}` | 3 > 3? **No** | Continue |
| 6 | 2 | 2 | 3 | `{2: 3, 1: 3}` | 3 > 3? **No** | Continue |
| 7 | 2 | 3 | 4 | `{2: 4, 1: 3}` | 4 > 3? **Yes** | **Return 2** ✅ |

**Result: `2`** ✅

---

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We iterate through the array once. Each hashmap lookup/insert is O(1) on average. In the worst case, we visit all `n` elements before finding the majority. |
| **Space** | **O(n)** | The hashmap stores up to `n` unique keys in the worst case (when all elements are distinct except the majority). In practice, at most `⌊n/2⌋ + 1` unique elements can exist (since the majority takes up more than half the slots). |

---

### Optimized Approach — Boyer-Moore Voting Algorithm

#### Key Insight

The Boyer-Moore Voting Algorithm works on this principle: **the majority element appears more than all other elements combined.** If we "cancel out" each occurrence of the majority element with a different element, the majority element will always have leftover occurrences.

Think of it like a battle:
- Every time two **different** elements meet, they both get eliminated.
- Since the majority element has **more than half** the army, it will always have survivors.

We track this using just two variables: a `candidate` and a `count`.

#### Algorithm Steps

1. Initialize `candidate` to the first element and `count` to `0`.
2. Iterate through every element:
   - If `count === 0`, pick the current element as the new `candidate`.
   - If the current element equals `candidate`, increment `count`.
   - Otherwise, decrement `count`.
3. Return `candidate` — it's guaranteed to be the majority element.

> **Why does this work?** When `count` hits 0, it means the candidate has been "cancelled out" by equal numbers of non-candidate elements. But since the majority element appears more than half the time, it can never be fully cancelled — it will always end up as the final candidate.

#### Code

```js
var majorityElement = function (nums) {
    let candidate = nums[0];
    let count = 0;

    for (const num of nums) {
        if (count === 0) {
            candidate = num;
        }

        if (num === candidate) {
            count++;
        } else {
            count--;
        }
    }

    return candidate;
};
```

#### Line-by-Line Code Explanation

```js
var majorityElement = function (nums) {
```
- Define the function that takes an array `nums`.

```js
    let candidate = nums[0];
```
- Initialize the candidate to the first element. This will be updated as we process the array.

```js
    let count = 0;
```
- Initialize the count to `0`. This tracks the "strength" of the current candidate.

```js
    for (const num of nums) {
```
- Iterate through every number in the array.

```js
        if (count === 0) {
            candidate = num;
        }
```
- If the count has dropped to `0`, it means the previous candidate was fully cancelled out. Pick the current element as the new candidate. This is like "resetting" the election.

```js
        if (num === candidate) {
            count++;
        } else {
            count--;
        }
```
- If the current element matches the candidate, it's a "vote for" the candidate → increment count. Otherwise, it's a "vote against" → decrement count. This is the "cancellation" step.

```js
    }

    return candidate;
```
- After processing all elements, the surviving candidate is the majority element. Return it.

```js
};
```
- Close the function.

---

#### Dry Run — Optimized (Boyer-Moore)

##### Example 1: `nums = [3, 2, 3]`

Initial: `candidate = 3`, `count = 0`

| Step | num | count before | count === 0? | candidate | num === candidate? | count after |
|------|-----|-------------|-------------|-----------|-------------------|------------|
| 1 | 3 | 0 | **Yes** → candidate = 3 | 3 | 3 === 3? **Yes** | 1 |
| 2 | 2 | 1 | No | 3 | 2 === 3? **No** | 0 |
| 3 | 3 | 0 | **Yes** → candidate = 3 | 3 | 3 === 3? **Yes** | 1 |

**Return `candidate = 3`** ✅

**What happened?** The `3` at index 0 was cancelled by `2` at index 1 (count dropped to 0). Then `3` at index 2 became the new candidate and survived with count 1.

---

##### Example 2: `nums = [2, 2, 1, 1, 1, 2, 2]`

Initial: `candidate = 2`, `count = 0`

| Step | num | count before | count === 0? | candidate | num === candidate? | count after |
|------|-----|-------------|-------------|-----------|-------------------|------------|
| 1 | 2 | 0 | **Yes** → candidate = 2 | 2 | 2 === 2? **Yes** | 1 |
| 2 | 2 | 1 | No | 2 | 2 === 2? **Yes** | 2 |
| 3 | 1 | 2 | No | 2 | 1 === 2? **No** | 1 |
| 4 | 1 | 1 | No | 2 | 1 === 2? **No** | 0 |
| 5 | 1 | 0 | **Yes** → candidate = 1 | 1 | 1 === 1? **Yes** | 1 |
| 6 | 2 | 1 | No | 1 | 2 === 1? **No** | 0 |
| 7 | 2 | 0 | **Yes** → candidate = 2 | 2 | 2 === 2? **Yes** | 1 |

**Return `candidate = 2`** ✅

**What happened step by step:**
- Steps 1-2: `2` builds up a count of 2.
- Steps 3-4: Two `1`s cancel out the two `2`s (count → 0).
- Step 5: `1` becomes the new candidate.
- Step 6: A `2` cancels out the `1` (count → 0).
- Step 7: `2` becomes the new candidate and survives.

This illustrates the key principle: even though `1` temporarily became the candidate, the majority element `2` always wins in the end because it has more occurrences.

---

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We iterate through the array exactly once. Each step does constant work (a comparison and an increment/decrement). |
| **Space** | **O(1)** | We only use two variables: `candidate` and `count`. No extra data structures needed, regardless of array size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Hashmap) | Optimized (Boyer-Moore Voting) |
|--|----------------------|-------------------------------|
| **Time** | O(n) | O(n) |
| **Space** | O(n) | **O(1)** ✅ |
| **Extra data structures?** | Yes (hashmap) | No |
| **Key idea** | Count frequencies, return when any count > ⌊n/2⌋ | Cancel out different elements; majority survives |
| **Simplicity** | Very easy to understand | Requires understanding the voting principle |
| **Early termination?** | Yes (returns as soon as threshold exceeded) | No (must scan entire array) |

> **Key insight:** The Boyer-Moore Voting Algorithm exploits the mathematical property that a majority element (appearing > n/2 times) can never be fully cancelled out by all other elements combined. This eliminates the need for any counting data structure, achieving O(1) space. This algorithm is a classic interview favorite because it elegantly solves the problem with optimal time AND space.
