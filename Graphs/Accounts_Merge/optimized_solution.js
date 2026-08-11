/**
 * LeetCode 721: Accounts Merge
 * Optimized Approach — Union-Find (DSU) with Path Compression + Union by Rank
 *
 * Use DSU to union all emails within the same account.
 * Then group emails by their root representative to form merged accounts.
 * No explicit graph construction needed.
 *
 * Time:  O(N * K * log(N * K))  — dominated by sorting emails
 * Space: O(N * K)               — parent + rank + emailToName maps
 *        where N = number of accounts, K = max emails per account
 */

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
