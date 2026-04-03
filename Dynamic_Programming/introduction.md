### Dynamic Programming Usage Hints
- How can we identify if the problem can be solved using DP?
    - We need to look for some keywords in the question like `shortest path`, `longest path`, `minimum cost`, `maximum cost`, `optimal path`, `no of paths`,`count` etc.
    - Mainly Optimzation problems can be solved using DP and using Greedy.

- DP mainly uses the concept of storing the results. But How do we store those results, When do we store those results and Where do we store those results and reuse it, these parameters keeps on changing based on the problem.

- DP focuses on DRY (Do not repeat yourself) principle. 

> DP is an optimisation technique used to solve problems that can be broken down into overlapping subproblems that have an optimal structure.

> Overlapping Subproblems: While solving a big problems, we repeatedly solve same smaller problems.

> Optimal Substructure: The solution to the big problem can be constructed from solution of smaller sub problems.

> Remember: DP is about storing and reusing the results of smaller sub problems, instead of recalculating again.

> Dynamic Programming is simply optimized recursion To understand DP, you must first understand recursion.

### DP vs Greedy

```
Greedy - Make the best local choice and hope to reach the global optimal solution.

DP -  Explore all possibilities ,if you find overlapping subproblems ,store result of subproblems in some data structure and reuse it to reach the final result.
```