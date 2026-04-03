### [Coin Change Problem:Leet code 322](https://leetcode.com/problems/coin-change/description/) 

### Algorithm
   -  This looks like a optimization problem, and it seems we can use greedy approach to solve it. But let's check if greedy approach works here.
   
   For example 1: coins = [1,2,5], amount = 11
   Greedy approach: 
   - Take the largest coin less than or equal to the remaining amount.
   - 11 - 5 = 6
   - 6 - 5 = 1
   - 1 - 1 = 0
   - Total coins = 3
   
   For example 2: coins = [1,3,4], amount = 6
   Greedy approach: 
   - Take the largest coin less than or equal to the remaining amount.
   - 6 - 4 = 2
   - 2 - 1 = 1
   - 1 - 1 = 0
   - Total coins = 3
   
   But the optimal solution is: 
   - 6 - 3 = 3
   - 3 - 3 = 0
   - Total coins = 2
   
   So greedy approach doesn't work here.

   **DP APPROACH**
     - We need to divide the problem such there are overlapping subproblems.
     -The algorithm comes out to be:

     `Minimum coins required to reach given amount = 1 + Min(f(amount-coin<sub>i</sub>) .where i is the coins denomination and coin<sub>i</sub> <= amount`.

     `Base Case:`
       - If amount is 0, then return 0 and once we reach 0 we get the answer.
       - If amount is negative, then return -1 means there is no denomination to reach the given amount.

---

### 🧠 Building Intuition — Forget Code, Think Like a Human First

Before looking at any code, let's understand this problem the way you'd solve it in **real life**.

---

#### The Shopkeeper Analogy

Imagine you're a shopkeeper and you need to give ₹6 change to a customer. You have **unlimited** coins of ₹1, ₹3, and ₹4.

You want to give **as few coins as possible** (because you're lazy 😄).

**What would you do?** You'd think:

> "Hmm, let me try using each coin and see which option gives me the fewest total coins."

- **Option A**: Use a ₹1 coin → now I still need to make ₹5. How many coins for ₹5? (I don't know yet, let me figure that out later)
- **Option B**: Use a ₹3 coin → now I still need to make ₹3. How many coins for ₹3? (I don't know yet either)
- **Option C**: Use a ₹4 coin → now I still need to make ₹2. How many coins for ₹2? (Same, need to figure out)

Then I'll pick **whichever option needed the fewest coins** and add 1 (for the coin I just used).

**That's it. That's the entire algorithm.** 🎉

---

#### Let's Solve It By Hand — No Code!

`coins = [1, 3, 4]`, `amount = 6`

Let's ask ourselves questions and answer them one by one:

**Q: Minimum coins to make ₹0?**
→ Easy! **0 coins**. We don't need any coins. ✅ (This is our base case)

**Q: Minimum coins to make ₹1?**
→ I can only use ₹1 coin (₹3 and ₹4 are too big)
→ Use ₹1 → remaining = ₹0 → we know ₹0 needs 0 coins
→ So ₹1 needs **0 + 1 = 1 coin** ✅

**Q: Minimum coins to make ₹2?**
→ Only ₹1 coin works (₹3 and ₹4 are too big)
→ Use ₹1 → remaining = ₹1 → we know ₹1 needs 1 coin
→ So ₹2 needs **1 + 1 = 2 coins** ✅

**Q: Minimum coins to make ₹3?**
→ Option A: Use ₹1 → remaining = ₹2 → needs 2 coins → total = 2 + 1 = **3**
→ Option B: Use ₹3 → remaining = ₹0 → needs 0 coins → total = 0 + 1 = **1** 🏆
→ Option C: ₹4 is too big, skip
→ Best = **1 coin** (just use ₹3) ✅

**Q: Minimum coins to make ₹4?**
→ Option A: Use ₹1 → remaining = ₹3 → needs 1 coin → total = 1 + 1 = **2**
→ Option B: Use ₹3 → remaining = ₹1 → needs 1 coin → total = 1 + 1 = **2**
→ Option C: Use ₹4 → remaining = ₹0 → needs 0 coins → total = 0 + 1 = **1** 🏆
→ Best = **1 coin** (just use ₹4) ✅

**Q: Minimum coins to make ₹5?**
→ Option A: Use ₹1 → remaining = ₹4 → needs 1 coin → total = 1 + 1 = **2**
→ Option B: Use ₹3 → remaining = ₹2 → needs 2 coins → total = 2 + 1 = **3**
→ Option C: Use ₹4 → remaining = ₹1 → needs 1 coin → total = 1 + 1 = **2**
→ Best = **2 coins** (₹1 + ₹4 or ₹4 + ₹1) ✅

**Q: Minimum coins to make ₹6?** ← this is our answer!
→ Option A: Use ₹1 → remaining = ₹5 → needs 2 coins → total = 2 + 1 = **3**
→ Option B: Use ₹3 → remaining = ₹3 → needs 1 coin → total = 1 + 1 = **2** 🏆
→ Option C: Use ₹4 → remaining = ₹2 → needs 2 coins → total = 2 + 1 = **3**
→ Best = **2 coins** (₹3 + ₹3) ✅

> **See the pattern?** For every amount, we just ask: "If I use this coin, what's left? And how many coins does that leftover need?" Then we pick the minimum. That's ALL there is to it.

---

#### The Simple Rule (in Plain English)

```
To find minimum coins for any amount:

    1. Try using each coin
    2. After using that coin, ask "how many coins do I need for the remaining amount?"
    3. Pick the option that gives the smallest total
    4. If remaining amount = 0 → done! need 0 more coins
    5. If remaining amount < 0 → this coin was too big, skip it
```

This is exactly what the formula in the algorithm section says:
`minCoins(amount) = 1 + Min(minCoins(amount - coin)  for each coin)`

---

### Brute Force Code Explanation (Recursive without DP)

Now that we understand the idea, let's see how to write it as code. The code is just **translating the shopkeeper's thinking into JavaScript**.

#### Full Code

```js
const coinChange = (coins, amount) => {

    function solve(remaining) {
        if (remaining === 0) return 0;
        if (remaining < 0) return Infinity;

        let minCoins = Infinity;

        for (let coin of coins) {
            let result = solve(remaining - coin);
            minCoins = Math.min(minCoins, result + 1);
        }

        return minCoins;
    }

    let answer = solve(amount);
    return answer === Infinity ? -1 : answer;
}
```

---

#### ⭐ Why Do We Add `+1`? (The Most Important Part!)

This is the line people get confused by:
```js
minCoins = Math.min(minCoins, result + 1);
```

**Think of it physically.** Imagine you have a bag where you collect coins:

> You need to make ₹5. You pick up a ₹2 coin and **put it in the bag**. 
> That's **1 coin in your bag now**.
>
> Now you still need ₹3 more. You ask your friend: "Hey, what's the minimum coins to make ₹3?"
> Your friend says: "**2 coins**" (maybe ₹1 + ₹2).
>
> So how many coins total?
> - 🪙 The ₹2 coin **you** put in = **1 coin**  ← this is the `+1`
> - 🪙🪙 The coins your **friend** gave = **2 coins** ← this is `result` (what `solve(remaining - coin)` returned)
> - **Total = 1 + 2 = 3 coins**

**Without the `+1`**, you'd say "2 coins to make ₹5" — but that only counts your friend's coins and **forgets the ₹2 coin you're holding!**

Let's see this with real numbers:

```
coins = [1, 2, 5], amount = 5

solve(5): I pick the ₹5 coin → remaining = 0
          solve(0) returns 0     ← "0 coins needed for ₹0"
          
          But I ALSO used the ₹5 coin! So total = 0 + 1 = 1 coin ✅
          
          Without +1: total = 0 coins for ₹5? That's wrong! ❌
          We used the ₹5 coin but didn't count it!
```

**One more example to make it crystal clear:**

```
coins = [1, 3, 4], amount = 6

solve(6): I pick ₹3 coin        → 1 coin used (the +1)
          remaining = 3
          solve(3): I pick ₹3 coin   → 1 coin used (the +1 again)
                    remaining = 0
                    solve(0) returns 0
                    total = 0 + 1 = 1  ← "1 coin for ₹3"
          total = 1 + 1 = 2            ← "2 coins for ₹6" (₹3 + ₹3) ✅
```

See how the `+1` happens at **every level**? Each time you pick a coin, you count it with `+1`. The recursive call only counts the coins for the **remaining** amount, not the one you just picked.

> **Simple rule**: `solve(x)` tells you how many coins OTHER people need for amount `x`. The `+1` counts the coin **YOU** just used.

---

#### Mapping Our Thinking → Code

Here is exactly how each part of our "shopkeeper thinking" becomes a line of code:

| What we said in English | What the code does |
|---|---|
| "I need to make change for this `remaining` amount" | `function solve(remaining)` |
| "If remaining is ₹0, I need 0 more coins" | `if (remaining === 0) return 0` |
| "If remaining is negative, this coin was too big — bad path" | `if (remaining < 0) return Infinity` |
| "Let me try each coin one by one" | `for (let coin of coins)` |
| "If I use this coin, how many coins do I need for the rest?" | `let result = solve(remaining - coin)` |
| "Is this better than my current best? (don't forget +1 for the coin I just used)" | `minCoins = Math.min(minCoins, result + 1)` |
| "Return my best answer" | `return minCoins` |
| "If no combination works, return -1" | `return answer === Infinity ? -1 : answer` |

---

#### Line by Line Explanation

```js
const coinChange = (coins, amount) => {
```
- The main function. Takes `coins` (like `[1, 3, 4]`) and `amount` (like `6`).

```js
    function solve(remaining) {
```
- A helper function inside `coinChange`. `remaining` = the amount still left to make. Think of it as **"how much change do I still owe?"**

```js
        if (remaining === 0) return 0;
```
- **Base case 1** 🟢: Remaining is 0 → we've made the exact amount! No more coins needed → return 0.

```js
        if (remaining < 0) return Infinity;
```
- **Base case 2** 🔴: Remaining went negative → the last coin we picked was too big. This path is impossible → return `Infinity` (meaning "this doesn't work").

  > **Why Infinity and not -1?** Because later we do `Math.min()` to find the best option. `Math.min(Infinity, 3)` = 3 (good — ignores the bad path). But `Math.min(-1, 3)` = -1 (bad — would pick the impossible path!). So `Infinity` makes bad paths automatically lose.

```js
        let minCoins = Infinity;
```
- We're about to try every coin. Start with `minCoins = Infinity` so any valid answer will be smaller and replace it.

```js
        for (let coin of coins) {
```
- Loop over each coin denomination. Like the shopkeeper saying "let me try ₹1... now ₹3... now ₹4..."

```js
            let result = solve(remaining - coin);
```
- **The key recursive step!** "If I use this coin, the remaining amount drops by `coin`. How many coins will I need for that smaller amount?" → Ask `solve` recursively.

  For example, if `remaining = 6` and `coin = 3`:  
  → `solve(6 - 3)` = `solve(3)` = "min coins to make ₹3"

```js
            minCoins = Math.min(minCoins, result + 1);
```
- `result` = coins needed for the remaining amount **after** using this coin.
- `result + 1` = total coins (the ones needed for remaining **+ this 1 coin** we just used).
- Keep the minimum across all coin choices.

```js
        return minCoins;
```
- Done trying all coins → return the best (minimum) we found.

```js
    let answer = solve(amount);
```
- Start the whole process with the full amount.

```js
    return answer === Infinity ? -1 : answer;
```
- If answer is still `Infinity`, no combination of coins can make the amount → return `-1` (as LeetCode requires). Otherwise return the count.

#### Dry Run for All 3 Examples (In Actual Execution Order)

The dry run follows **exactly how the code executes** — we start from `solve(amount)`, dive deep through recursion, and then unwind back up as each call returns.

---

#### Example 3 (Simplest First): `coins = [1]`, `amount = 0` → Expected Output: **0**

Let's start with the easiest one.

The code runs:
```js
let answer = solve(0);
```

**📍 solve(0) called** → remaining = 0
```js
if (remaining === 0) return 0;  // ← this line runs immediately!
```
remaining is 0 → **BASE CASE!** → returns **0** right away.

We never enter the `for` loop at all. No coins needed!

Back in main function:
```js
answer = 0
0 !== Infinity → return 0
```

✅ **Answer = 0** (need zero coins to make zero amount. You owe ₹0, give nothing!)

---

#### Example 2: `coins = [2]`, `amount = 3` → Expected Output: **-1**

This shows what happens when it's **impossible**.

```js
let answer = solve(3);  // start here
```

**📍 solve(3) called** → remaining = 3, minCoins = ∞

The `for` loop starts. We only have one coin: `[2]`

```
🪙 coin = 2: result = solve(3 - 2) = solve(1)    ← need to compute this first!
```

We can't continue solve(3) yet — we need to wait for solve(1) to return. So the code **dives into** solve(1):

---

> **📍 solve(1) called** → remaining = 1, minCoins = ∞
> 
> ```
> 🪙 coin = 2: result = solve(1 - 2) = solve(-1)    ← need to compute this
> ```
> 
> > **📍 solve(-1) called** → remaining = -1
> > ```js
> > if (remaining < 0) return Infinity;  // ← this line runs!
> > ```
> > remaining is negative → **BASE CASE!** → returns **∞** (impossible!)
> 
> Back in solve(1):
> ```
> 🪙 coin = 2: result = ∞, so result + 1 = ∞. minCoins = min(∞, ∞) = ∞
> ```
> No more coins to try. **solve(1) returns ∞** (impossible to make ₹1 with only ₹2 coins!)

---

Back in solve(3):
```
🪙 coin = 2: solve(1) returned ∞, so result + 1 = ∞. minCoins = min(∞, ∞) = ∞
```

No more coins to try. **solve(3) returns ∞**

Back in main function:
```js
answer = Infinity
Infinity === Infinity → return -1
```

✅ **Answer = -1** (impossible! ₹2 coins can never make an odd amount like ₹3)

> **Key insight**: The ∞ from solve(-1) **bubbled up** through solve(1) to solve(3). When a path is impossible, ∞ keeps propagating up until we convert it to -1 at the end.

---

#### Example 1: `coins = [1, 2, 5]`, `amount = 11` → Expected Output: **3**

This is the big one! Let's trace exactly how the code executes.

```js
let answer = solve(11);  // start here
```

**📍 solve(11) called** → remaining = 11, minCoins = ∞

The `for` loop starts with coin = 1:
```
🪙 coin = 1: result = solve(11 - 1) = solve(10)    ← need to compute this first!
```

We can't finish solve(11) yet. The code **dives into** solve(10):

```
📍 solve(10) called → coin = 1 → calls solve(9)
   📍 solve(9) called → coin = 1 → calls solve(8)
      📍 solve(8) called → coin = 1 → calls solve(7)
         📍 solve(7) called → coin = 1 → calls solve(6)
            📍 solve(6) called → coin = 1 → calls solve(5)
               📍 solve(5) called → coin = 1 → calls solve(4)
                  📍 solve(4) called → coin = 1 → calls solve(3)
                     📍 solve(3) called → coin = 1 → calls solve(2)
                        📍 solve(2) called → coin = 1 → calls solve(1)
                           📍 solve(1) called → coin = 1 → calls solve(0)
                              📍 solve(0) called → remaining = 0 → BASE CASE! returns 0
```

The recursion has dived **11 levels deep** (each level tried coin=1 first). Now it hits the base case and starts **unwinding back up**. Let's follow each function as it completes:

---

**📍 Unwinding solve(1)** — remaining = 1, minCoins = ∞

solve(1) was waiting for solve(0). Now it has the answer:

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(1-1) = solve(0) → returned **0** | 0 | 0 + 1 = **1** | min(∞, 1) = **1** |
| 2 | solve(1-2) = solve(-1) → remaining < 0 → **∞** | ∞ | ∞ | min(1, ∞) = **1** |
| 5 | solve(1-5) = solve(-4) → remaining < 0 → **∞** | ∞ | ∞ | min(1, ∞) = **1** |

**solve(1) returns 1** ← "1 coin to make ₹1" (use ₹1)

---

**📍 Unwinding solve(2)** — remaining = 2, minCoins = ∞

solve(2) was waiting for solve(1). Now it has the answer:

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(2-1) = solve(1) → returned **1** | 1 | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | solve(2-2) = solve(0) → returned **0** | 0 | 0 + 1 = **1** | min(2, 1) = **1** ✅ |
| 5 | solve(2-5) = solve(-3) → remaining < 0 → **∞** | ∞ | ∞ | min(1, ∞) = **1** |

**solve(2) returns 1** ← "1 coin to make ₹2" (use ₹2)

---

**📍 Unwinding solve(3)** — remaining = 3, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(3-1) = solve(2) → returned **1** | 1 | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | solve(3-2) = solve(1) → returned **1** | 1 | 1 + 1 = **2** | min(2, 2) = **2** |
| 5 | solve(3-5) = solve(-2) → remaining < 0 → **∞** | ∞ | ∞ | min(2, ∞) = **2** |

**solve(3) returns 2** ← "2 coins to make ₹3" (₹2 + ₹1)

---

**📍 Unwinding solve(4)** — remaining = 4, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(4-1) = solve(3) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | solve(4-2) = solve(2) → returned **1** | 1 | 1 + 1 = **2** | min(3, 2) = **2** ✅ |
| 5 | solve(4-5) = solve(-1) → remaining < 0 → **∞** | ∞ | ∞ | min(2, ∞) = **2** |

**solve(4) returns 2** ← "2 coins to make ₹4" (₹2 + ₹2)

---

**📍 Unwinding solve(5)** — remaining = 5, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(5-1) = solve(4) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | solve(5-2) = solve(3) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |
| 5 | solve(5-5) = solve(0) → returned **0** | 0 | 0 + 1 = **1** | min(3, 1) = **1** ✅ |

**solve(5) returns 1** ← "1 coin to make ₹5" (just use ₹5!)

---

**📍 Unwinding solve(6)** — remaining = 6, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(6-1) = solve(5) → returned **1** | 1 | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | solve(6-2) = solve(4) → returned **2** | 2 | 2 + 1 = **3** | min(2, 3) = **2** |
| 5 | solve(6-5) = solve(1) → returned **1** | 1 | 1 + 1 = **2** | min(2, 2) = **2** |

**solve(6) returns 2** ← "2 coins to make ₹6" (₹5 + ₹1)

---

**📍 Unwinding solve(7)** — remaining = 7, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(7-1) = solve(6) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | solve(7-2) = solve(5) → returned **1** | 1 | 1 + 1 = **2** | min(3, 2) = **2** ✅ |
| 5 | solve(7-5) = solve(2) → returned **1** | 1 | 1 + 1 = **2** | min(2, 2) = **2** |

**solve(7) returns 2** ← "2 coins to make ₹7" (₹5 + ₹2)

---

**📍 Unwinding solve(8)** — remaining = 8, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(8-1) = solve(7) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | solve(8-2) = solve(6) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |
| 5 | solve(8-5) = solve(3) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |

**solve(8) returns 3** ← "3 coins to make ₹8" (₹5 + ₹2 + ₹1)

---

**📍 Unwinding solve(9)** — remaining = 9, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(9-1) = solve(8) → returned **3** | 3 | 3 + 1 = **4** | min(∞, 4) = **4** |
| 2 | solve(9-2) = solve(7) → returned **2** | 2 | 2 + 1 = **3** | min(4, 3) = **3** ✅ |
| 5 | solve(9-5) = solve(4) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |

**solve(9) returns 3** ← "3 coins to make ₹9" (₹5 + ₹2 + ₹2)

---

**📍 Unwinding solve(10)** — remaining = 10, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(10-1) = solve(9) → returned **3** | 3 | 3 + 1 = **4** | min(∞, 4) = **4** |
| 2 | solve(10-2) = solve(8) → returned **3** | 3 | 3 + 1 = **4** | min(4, 4) = **4** |
| 5 | solve(10-5) = solve(5) → returned **1** | 1 | 1 + 1 = **2** | min(4, 2) = **2** ✅ |

**solve(10) returns 2** ← "2 coins to make ₹10" (₹5 + ₹5)

---

**📍 Unwinding solve(11)** ← **THE ORIGINAL CALL!** — remaining = 11, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 1 | solve(11-1) = solve(10) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | solve(11-2) = solve(9) → returned **3** | 3 | 3 + 1 = **4** | min(3, 4) = **3** |
| 5 | solve(11-5) = solve(6) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |

**solve(11) returns 3** 🏆

Back in main function:
```js
answer = 3
3 !== Infinity → return 3
```

✅ **Answer = 3** (₹5 + ₹5 + ₹1 = 11)

---

**Summary — What happened in execution order:**

```
1. solve(11) called → needs solve(10) → pauses
2. solve(10) called → needs solve(9) → pauses
3. solve(9) called → needs solve(8) → pauses
   ... (chain continues, each one pausing)
11. solve(1) called → needs solve(0) → pauses
12. solve(0) called → BASE CASE → returns 0 ← FIRST thing to actually complete!
13. solve(1) completes → returns 1 (tries all 3 coins, picks best)
14. solve(2) completes → returns 1
15. solve(3) completes → returns 2
16. solve(4) completes → returns 2
17. solve(5) completes → returns 1
18. solve(6) completes → returns 2
19. solve(7) completes → returns 2
20. solve(8) completes → returns 3
21. solve(9) completes → returns 3
22. solve(10) completes → returns 2
23. solve(11) completes → returns 3 ← LAST thing to complete! 🏆
```

> **Important note about brute force**: In reality, `solve(1)`, `solve(2)`, etc. are called **MANY times** (not just once). For example, `solve(1)` gets called from `solve(2)` via coin=1, from `solve(3)` via coin=2, from `solve(6)` via coin=5, etc. Each time it's called, it does the **exact same work** again and returns the same answer. Above we show the result once for clarity, but the brute force recomputes everything — that's why it's so slow and why DP is needed to **remember** these answers.

---

#### Example 4: `coins = [2, 5]`, `amount = 14` → Expected Output: **4**

This example is interesting because **some amounts are impossible** (like ₹1 and ₹3 — you can't make them with only ₹2 and ₹5 coins), while others are possible. Let's see how the code handles this mix!

```js
let answer = solve(14);  // start here
```

**📍 solve(14) called** → remaining = 14, minCoins = ∞

The `for` loop starts with coin = 2:
```
🪙 coin = 2: result = solve(14 - 2) = solve(12)    ← need to compute this first!
```

The code **dives into** solve(12), which dives into solve(10), and so on — all the way down via coin=2:

```
📍 solve(14) called → coin = 2 → calls solve(12)
   📍 solve(12) called → coin = 2 → calls solve(10)
      📍 solve(10) called → coin = 2 → calls solve(8)
         📍 solve(8) called → coin = 2 → calls solve(6)
            📍 solve(6) called → coin = 2 → calls solve(4)
               📍 solve(4) called → coin = 2 → calls solve(2)
                  📍 solve(2) called → coin = 2 → calls solve(0)
                     📍 solve(0) called → remaining = 0 → BASE CASE! returns 0
```

The recursion has dived **7 levels deep** (each level tried coin=2 first). Now it hits the base case and starts **unwinding back up**:

---

**📍 Unwinding solve(1)** — remaining = 1, minCoins = ∞

> This gets called later (e.g. when solve(6) tries coin=5 → solve(1)). Let's resolve it now since we'll need it.

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(1-2) = solve(-1) → remaining < 0 → **∞** | ∞ | ∞ | min(∞, ∞) = **∞** |
| 5 | solve(1-5) = solve(-4) → remaining < 0 → **∞** | ∞ | ∞ | min(∞, ∞) = **∞** |

**solve(1) returns ∞** ← ❌ IMPOSSIBLE! Can't make ₹1 with ₹2 and ₹5 coins

---

**📍 Unwinding solve(2)** — remaining = 2, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(2-2) = solve(0) → returned **0** | 0 | 0 + 1 = **1** | min(∞, 1) = **1** ✅ |
| 5 | solve(2-5) = solve(-3) → remaining < 0 → **∞** | ∞ | ∞ | min(1, ∞) = **1** |

**solve(2) returns 1** ← "1 coin to make ₹2" (use ₹2)

---

**📍 Unwinding solve(3)** — remaining = 3, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(3-2) = solve(1) → returned **∞** | ∞ | ∞ | min(∞, ∞) = **∞** |
| 5 | solve(3-5) = solve(-2) → remaining < 0 → **∞** | ∞ | ∞ | min(∞, ∞) = **∞** |

**solve(3) returns ∞** ← ❌ IMPOSSIBLE! Can't make ₹3 either

> Notice: ₹1 is impossible, and ₹3 = ₹2 + ₹1 needs ₹1 which is impossible, so ₹3 is also impossible. The ∞ propagates!

---

**📍 Unwinding solve(4)** — remaining = 4, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(4-2) = solve(2) → returned **1** | 1 | 1 + 1 = **2** | min(∞, 2) = **2** ✅ |
| 5 | solve(4-5) = solve(-1) → remaining < 0 → **∞** | ∞ | ∞ | min(2, ∞) = **2** |

**solve(4) returns 2** ← "2 coins to make ₹4" (₹2 + ₹2)

---

**📍 Unwinding solve(5)** — remaining = 5, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(5-2) = solve(3) → returned **∞** | ∞ | ∞ | min(∞, ∞) = **∞** |
| 5 | solve(5-5) = solve(0) → returned **0** | 0 | 0 + 1 = **1** | min(∞, 1) = **1** ✅ |

**solve(5) returns 1** ← "1 coin to make ₹5" (use ₹5)

> Interesting! coin=2 path failed (₹3 is impossible), but coin=5 path worked!

---

**📍 Unwinding solve(6)** — remaining = 6, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(6-2) = solve(4) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 5 | solve(6-5) = solve(1) → returned **∞** | ∞ | ∞ | min(3, ∞) = **3** |

**solve(6) returns 3** ← "3 coins to make ₹6" (₹2 + ₹2 + ₹2)

> coin=5 path failed (₹1 is impossible), but coin=2 path worked!

---

**📍 Unwinding solve(7)** — remaining = 7, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(7-2) = solve(5) → returned **1** | 1 | 1 + 1 = **2** | min(∞, 2) = **2** |
| 5 | solve(7-5) = solve(2) → returned **1** | 1 | 1 + 1 = **2** | min(2, 2) = **2** |

**solve(7) returns 2** ← "2 coins to make ₹7" (₹5 + ₹2 or ₹2 + ₹5)

---

**📍 Unwinding solve(8)** — remaining = 8, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(8-2) = solve(6) → returned **3** | 3 | 3 + 1 = **4** | min(∞, 4) = **4** |
| 5 | solve(8-5) = solve(3) → returned **∞** | ∞ | ∞ | min(4, ∞) = **4** |

**solve(8) returns 4** ← "4 coins to make ₹8" (₹2 + ₹2 + ₹2 + ₹2)

---

**📍 Unwinding solve(9)** — remaining = 9, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(9-2) = solve(7) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 5 | solve(9-5) = solve(4) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |

**solve(9) returns 3** ← "3 coins to make ₹9" (₹5 + ₹2 + ₹2 or ₹2 + ₹2 + ₹5)

---

**📍 Unwinding solve(10)** — remaining = 10, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(10-2) = solve(8) → returned **4** | 4 | 4 + 1 = **5** | min(∞, 5) = **5** |
| 5 | solve(10-5) = solve(5) → returned **1** | 1 | 1 + 1 = **2** | min(5, 2) = **2** ✅ |

**solve(10) returns 2** ← "2 coins to make ₹10" (₹5 + ₹5)

> coin=2 path gives 5 coins (₹2×5), but coin=5 path gives just 2 coins (₹5×2). Big difference!

---

**📍 Unwinding solve(11)** — remaining = 11, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(11-2) = solve(9) → returned **3** | 3 | 3 + 1 = **4** | min(∞, 4) = **4** |
| 5 | solve(11-5) = solve(6) → returned **3** | 3 | 3 + 1 = **4** | min(4, 4) = **4** |

**solve(11) returns 4** ← "4 coins to make ₹11" (₹5 + ₹2 + ₹2 + ₹2)

---

**📍 Unwinding solve(12)** — remaining = 12, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(12-2) = solve(10) → returned **2** | 2 | 2 + 1 = **3** | min(∞, 3) = **3** |
| 5 | solve(12-5) = solve(7) → returned **2** | 2 | 2 + 1 = **3** | min(3, 3) = **3** |

**solve(12) returns 3** ← "3 coins to make ₹12" (₹5 + ₹5 + ₹2 or ₹2 + ₹5 + ₹5)

---

**📍 Unwinding solve(13)** — remaining = 13, minCoins = ∞

> This gets called when solve(14) tries coin=2 → it needs solve(12) (done above), and then tries coin=5 → it needs solve(9) (done above). But let's also resolve solve(13) since solve(14) via coin=2 goes through solve(12), not solve(13). Actually solve(14) tries coin=2 → solve(12), and coin=5 → solve(9). So solve(13) is NOT needed for solve(14)! We can skip it.

---

**📍 Unwinding solve(14)** ← **THE ORIGINAL CALL!** — remaining = 14, minCoins = ∞

| 🪙 Coin | What happens | result | result + 1 | minCoins |
|---------|-------------|--------|------------|----------|
| 2 | solve(14-2) = solve(12) → returned **3** | 3 | 3 + 1 = **4** | min(∞, 4) = **4** |
| 5 | solve(14-5) = solve(9) → returned **3** | 3 | 3 + 1 = **4** | min(4, 4) = **4** |

**solve(14) returns 4** 🏆

Back in main function:
```js
answer = 4
4 !== Infinity → return 4
```

✅ **Answer = 4** (₹5 + ₹5 + ₹2 + ₹2 = 14, or ₹2 + ₹2 + ₹5 + ₹5 = 14)

---

**Summary table for Example 4:**

| Amount | Min coins | Best combination | Note |
|--------|-----------|-----------------|------|
| 0 | 0 | — | base case |
| 1 | ∞ | ❌ impossible | no coin ≤ 1 works |
| 2 | 1 | ₹2 | |
| 3 | ∞ | ❌ impossible | ₹2 leaves ₹1 (impossible), ₹5 too big |
| 4 | 2 | ₹2+₹2 | |
| 5 | 1 | ₹5 | |
| 6 | 3 | ₹2+₹2+₹2 | ₹5 leaves ₹1 (impossible) |
| 7 | 2 | ₹5+₹2 | |
| 8 | 4 | ₹2+₹2+₹2+₹2 | ₹5 leaves ₹3 (impossible) |
| 9 | 3 | ₹5+₹2+₹2 | |
| 10 | 2 | ₹5+₹5 | ₹2 path gives 5 coins! |
| 11 | 4 | ₹5+₹2+₹2+₹2 | |
| 12 | 3 | ₹5+₹5+₹2 | |
| **14** | **4** | **₹5+₹5+₹2+₹2** ✅ | |

> **Key takeaway from this example**: Not every amount is reachable! ₹1 and ₹3 are impossible, and that ∞ **blocks** certain paths. For example, solve(6) can't use coin=5 because that leaves ₹1 which is impossible. The algorithm naturally handles this — ∞ flows through `result + 1` (∞ + 1 = ∞) and gets eliminated by `Math.min`.

---

#### Why This is Called "Brute Force"

It's brute force because **we try EVERY possible combination** without being smart about it. Notice in the trace above:
- `solve(1)` was called from `solve(2)`, from `solve(3)`, from `solve(4)` — **multiple times**!
- `solve(2)` was also called from multiple places.

These repeated calculations are called **overlapping subproblems**. The brute force wastes time re-computing the same answers. That's exactly what DP fixes by **remembering** (caching) answers we've already computed.

---

#### Brute Force Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O(n<sup>amount</sup>) where n = number of coins | At each level, we try `n` coins. The tree can be `amount` levels deep. This is **exponential** — way too slow for large inputs. |
| **Space** | O(amount) | Depth of recursion stack. The deepest path uses the smallest coin (₹1), going `amount` levels deep. |

> **Why this is too slow**: For `coins = [1,2,5]`, `amount = 100`, we'd make roughly 3<sup>100</sup> recursive calls — that's more than atoms in the universe! DP brings this down to just O(n × amount) by caching results.


### Code Explanation


### video explanation
https://namastedev.com/learn/namaste-dsa/coin-change-top-down-recursive



### Dry Run


### Time and Space complexity

---

---

## Bottom Up DP Solution (Tabulation)

### How Bottom-Up Relates to What We Already Know

Remember the brute force dry run? We traced `solve(0)`, `solve(1)`, `solve(2)`, ... all the way up to `solve(11)`. Each one asked: *"try every coin, pick the minimum."*

**Bottom-up does the exact same thing** — but instead of using recursion, we use a simple `for` loop that fills an array from index 0 to `amount`. No recursion, no call stack, no memoization object. Just a loop and an array.

| Brute Force (Top-Down) | Bottom-Up (Tabulation) |
|---|---|
| Starts from `solve(amount)` and dives down | Starts from `dp[0]` and builds up |
| Uses recursion (function calls itself) | Uses a `for` loop (no recursion) |
| Needs memoization (`dp = {}`) to avoid recomputation | Array is naturally filled in order — no recomputation |
| Slower due to recursion overhead | Faster — just a loop |
| Same time complexity: O(n × amount) | Same time complexity: O(n × amount) |

---

### Full Code

```js
const coinChange = (coins, amount) => {
    let dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (i - coin >= 0) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}
```

---

### Line by Line Explanation

```js
const coinChange = (coins, amount) => {
```
- Main function. Takes `coins` (like `[1, 2, 5]`) and `amount` (like `11`).

```js
    let dp = new Array(amount + 1).fill(Infinity);
```
- Create an array of size `amount + 1` (indices 0 to amount).
- Fill every slot with `Infinity` meaning "I don't know the answer yet / impossible so far".
- Why `amount + 1`? Because we need slots for 0, 1, 2, ... amount. That's `amount + 1` slots.

  For `amount = 5`:
  ```
  dp = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity]
        dp[0]    dp[1]     dp[2]     dp[3]     dp[4]     dp[5]
  ```

```js
    dp[0] = 0;
```
- **Base case**: To make amount 0, we need **0 coins**. Same base case as brute force!

  ```
  dp = [0, Infinity, Infinity, Infinity, Infinity, Infinity]
        ✅
  ```

```js
    for (let i = 1; i <= amount; i++) {
```
- **Outer loop**: Go through every amount from 1 to `amount`, one by one.
- This is just like our dry run where we solved `solve(1)`, then `solve(2)`, then `solve(3)`, etc.
- `i` = the current amount we're computing the answer for.

```js
        for (let coin of coins) {
```
- **Inner loop**: For each amount `i`, try every coin denomination.
- Same as brute force's `for (let coin of coins)` — we try all coins and pick the best.

```js
            if (i - coin >= 0) {
```
- **Guard check**: Only try this coin if it's not too big for the current amount.
- If `coin > i`, then `i - coin` would be negative — can't use a ₹5 coin to make ₹3!
- This replaces the brute force's `if (remaining < 0) return Infinity` base case.

```js
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
```
- **THE KEY LINE!** This is the exact same logic as the brute force:
  - `dp[i - coin]` = "how many coins do I need for the remaining amount after using this coin?" (same as `solve(remaining - coin)`)
  - `+ 1` = "count the coin I just used" (same as `result + 1`)
  - `Math.min(dp[i], ...)` = "keep the best option so far" (same as `Math.min(minCoins, ...)`)

  > **This single line IS the entire algorithm.** Everything else is just setup.

```js
    return dp[amount] === Infinity ? -1 : dp[amount];
```
- After the loop, `dp[amount]` has our answer.
- If it's still `Infinity`, no combination of coins can make the amount → return `-1`.
- Otherwise return the minimum number of coins.

---

### Mapping Brute Force → Bottom Up

Every part of the brute force has a direct equivalent in the bottom-up solution:

| Brute Force | Bottom-Up | What it does |
|---|---|---|
| `solve(remaining)` | `dp[i]` | "answer for this amount" |
| `if (remaining === 0) return 0` | `dp[0] = 0` | base case |
| `if (remaining < 0) return Infinity` | `if (i - coin >= 0)` | skip coins that are too big |
| `let minCoins = Infinity` | `fill(Infinity)` | start with "impossible" |
| `for (let coin of coins)` | `for (let coin of coins)` | try every coin (identical!) |
| `solve(remaining - coin)` | `dp[i - coin]` | look up answer for remaining amount |
| `result + 1` | `dp[i - coin] + 1` | count the coin we just used |
| `Math.min(minCoins, result + 1)` | `Math.min(dp[i], dp[i - coin] + 1)` | keep the best |
| `return answer === Infinity ? -1 : answer` | `return dp[amount] === Infinity ? -1 : dp[amount]` | convert impossible to -1 |

> **Same algorithm, different style.** Bottom-up replaces recursion with a loop and replaces the `dp = {}` cache with a pre-filled array.

---

### Dry Run: `coins = [1, 2, 5]`, `amount = 11`

**Initial state:**
```
dp = [0, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
      0  1  2  3  4  5  6  7  8  9  10 11
      ✅ base case
```

Now the outer loop runs from `i = 1` to `i = 11`. For each `i`, we try all coins:

---

**i = 1** (Finding min coins for amount ₹1)

| 🪙 Coin | i - coin | Check i - coin ≥ 0? | dp[i - coin] | dp[i - coin] + 1 | dp[1] updated to |
|---------|----------|---------------------|-------------|-------------------|------------------|
| 1 | 1 - 1 = 0 | 0 ≥ 0 ✅ | dp[0] = **0** | 0 + 1 = **1** | min(∞, 1) = **1** |
| 2 | 1 - 2 = -1 | -1 ≥ 0 ❌ skip | — | — | stays **1** |
| 5 | 1 - 5 = -4 | -4 ≥ 0 ❌ skip | — | — | stays **1** |

```
dp = [0, 1, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
         ✅
```

---

**i = 2** (Finding min coins for amount ₹2)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[2] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 2 - 1 = 1 | ✅ | dp[1] = **1** | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | 2 - 2 = 0 | ✅ | dp[0] = **0** | 0 + 1 = **1** | min(2, 1) = **1** ✅ |
| 5 | 2 - 5 = -3 | ❌ | — | — | stays **1** |

```
dp = [0, 1, 1, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
            ✅
```

---

**i = 3** (Finding min coins for amount ₹3)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[3] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 3 - 1 = 2 | ✅ | dp[2] = **1** | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | 3 - 2 = 1 | ✅ | dp[1] = **1** | 1 + 1 = **2** | min(2, 2) = **2** |
| 5 | 3 - 5 = -2 | ❌ | — | — | stays **2** |

```
dp = [0, 1, 1, 2, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
               ✅
```

---

**i = 4** (Finding min coins for amount ₹4)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[4] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 4 - 1 = 3 | ✅ | dp[3] = **2** | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | 4 - 2 = 2 | ✅ | dp[2] = **1** | 1 + 1 = **2** | min(3, 2) = **2** ✅ |
| 5 | 4 - 5 = -1 | ❌ | — | — | stays **2** |

```
dp = [0, 1, 1, 2, 2, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
                  ✅
```

---

**i = 5** (Finding min coins for amount ₹5)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[5] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 5 - 1 = 4 | ✅ | dp[4] = **2** | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | 5 - 2 = 3 | ✅ | dp[3] = **2** | 2 + 1 = **3** | min(3, 3) = **3** |
| 5 | 5 - 5 = 0 | ✅ | dp[0] = **0** | 0 + 1 = **1** | min(3, 1) = **1** ✅ |

```
dp = [0, 1, 1, 2, 2, 1, ∞, ∞, ∞, ∞, ∞, ∞]
                     ✅
```

> First time coin=5 is usable! And it gives the best result (just 1 coin).

---

**i = 6** (Finding min coins for amount ₹6)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[6] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 6 - 1 = 5 | ✅ | dp[5] = **1** | 1 + 1 = **2** | min(∞, 2) = **2** |
| 2 | 6 - 2 = 4 | ✅ | dp[4] = **2** | 2 + 1 = **3** | min(2, 3) = **2** |
| 5 | 6 - 5 = 1 | ✅ | dp[1] = **1** | 1 + 1 = **2** | min(2, 2) = **2** |

```
dp = [0, 1, 1, 2, 2, 1, 2, ∞, ∞, ∞, ∞, ∞]
                        ✅
```

---

**i = 7** (Finding min coins for amount ₹7)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[7] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 7 - 1 = 6 | ✅ | dp[6] = **2** | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | 7 - 2 = 5 | ✅ | dp[5] = **1** | 1 + 1 = **2** | min(3, 2) = **2** ✅ |
| 5 | 7 - 5 = 2 | ✅ | dp[2] = **1** | 1 + 1 = **2** | min(2, 2) = **2** |

```
dp = [0, 1, 1, 2, 2, 1, 2, 2, ∞, ∞, ∞, ∞]
                           ✅
```

---

**i = 8** (Finding min coins for amount ₹8)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[8] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 8 - 1 = 7 | ✅ | dp[7] = **2** | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | 8 - 2 = 6 | ✅ | dp[6] = **2** | 2 + 1 = **3** | min(3, 3) = **3** |
| 5 | 8 - 5 = 3 | ✅ | dp[3] = **2** | 2 + 1 = **3** | min(3, 3) = **3** |

```
dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, ∞, ∞, ∞]
                              ✅
```

---

**i = 9** (Finding min coins for amount ₹9)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[9] updated to |
|---------|----------|-------|-------------|-------------------|------------------|
| 1 | 9 - 1 = 8 | ✅ | dp[8] = **3** | 3 + 1 = **4** | min(∞, 4) = **4** |
| 2 | 9 - 2 = 7 | ✅ | dp[7] = **2** | 2 + 1 = **3** | min(4, 3) = **3** ✅ |
| 5 | 9 - 5 = 4 | ✅ | dp[4] = **2** | 2 + 1 = **3** | min(3, 3) = **3** |

```
dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, ∞, ∞]
                                 ✅
```

---

**i = 10** (Finding min coins for amount ₹10)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[10] updated to |
|---------|----------|-------|-------------|-------------------|--------------------|
| 1 | 10 - 1 = 9 | ✅ | dp[9] = **3** | 3 + 1 = **4** | min(∞, 4) = **4** |
| 2 | 10 - 2 = 8 | ✅ | dp[8] = **3** | 3 + 1 = **4** | min(4, 4) = **4** |
| 5 | 10 - 5 = 5 | ✅ | dp[5] = **1** | 1 + 1 = **2** | min(4, 2) = **2** ✅ |

```
dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, ∞]
                                    ✅
```

---

**i = 11** ← **THE FINAL ONE!** (Finding min coins for amount ₹11)

| 🪙 Coin | i - coin | Check | dp[i - coin] | dp[i - coin] + 1 | dp[11] updated to |
|---------|----------|-------|-------------|-------------------|--------------------|
| 1 | 11 - 1 = 10 | ✅ | dp[10] = **2** | 2 + 1 = **3** | min(∞, 3) = **3** |
| 2 | 11 - 2 = 9 | ✅ | dp[9] = **3** | 3 + 1 = **4** | min(3, 4) = **3** |
| 5 | 11 - 5 = 6 | ✅ | dp[6] = **2** | 2 + 1 = **3** | min(3, 3) = **3** |

```
dp = [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3]
                                       ✅
```

Last line: `dp[11] = 3`, `3 !== Infinity` → **return 3**

✅ **Answer = 3** (₹5 + ₹5 + ₹1 = 11)

> **Notice**: The dp array values are exactly the same as the brute force results! Compare with the brute force summary table — every number matches. Same algorithm, just built forward instead of backward.

---

### Why Bottom-Up is Faster Than Top-Down

| Factor | Top-Down (Brute Force / Memoized) | Bottom-Up (Tabulation) |
|--------|----------------------------------|----------------------|
| **Recursion overhead** | Every `solve(x)` call creates a stack frame | No recursion at all — just a `for` loop |
| **Data structure** | `dp = {}` (object/hashmap, slower lookups) | `dp = new Array()` (array, direct index access) |
| **CPU cache** | Jumps around memory (recursive calls are unpredictable) | Sequential array access (CPU cache-friendly) |
| **Risk of stack overflow** | Very deep recursion can crash | No risk — no recursion |
| **Code simplicity** | Needs base cases + memo check + recursion | Just a loop filling an array |

---

### Bottom-Up Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O(n × amount) | Outer loop runs `amount` times. Inner loop runs `n` times (n = number of coins). Total = n × amount. |
| **Space** | O(amount) | The `dp` array has `amount + 1` elements. |

---

### Comparison of All 3 Approaches

| Approach | Time | Space | Notes |
|----------|------|-------|-------|
| **Brute Force** (recursive, no memo) | O(n<sup>amount</sup>) | O(amount) | Exponential! Way too slow. Recomputes everything. |
| **Top-Down DP** (recursive + memoization) | O(n × amount) | O(amount) | Fast! But has recursion overhead. |
| **Bottom-Up DP** (tabulation) | O(n × amount) | O(amount) | Fastest! No recursion. Array-based. Best for interviews. |

> **Takeaway**: Brute Force → Top-Down → Bottom-Up is the natural progression. You start with brute force to understand the problem, add memoization to make it fast, then convert to bottom-up for the cleanest and most efficient solution.