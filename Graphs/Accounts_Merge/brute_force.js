/**
 * LeetCode 721: Accounts Merge
 * Brute Force Approach — DFS on Graph (Recursive)
 *
 * Build an adjacency list graph where emails are nodes.
 * Emails within the same account are connected via edges.
 * Then use DFS to find connected components — each component is one merged account.
 *
 * Time:  O(N * K * log(N * K))  — dominated by sorting emails
 * Space: O(N * K)               — graph + visited set + recursion stack
 *        where N = number of accounts, K = max emails per account
 */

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
