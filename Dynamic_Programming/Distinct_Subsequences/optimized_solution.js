var numDistinct = function(s, t) {
    const m = s.length, n = t.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));

    const solve = (i, j) => {
        if (j < 0) return 1;
        if (i < 0) return 0;

        if (memo[i][j] !== -1) return memo[i][j];

        if (s[i] === t[j]) {
            memo[i][j] = solve(i - 1, j - 1) + solve(i - 1, j);
        } else {
            memo[i][j] = solve(i - 1, j);
        }

        return memo[i][j];
    };

    return solve(m - 1, n - 1);
};
