var numDistinct = function(s, t) {
    const solve = (i, j) => { // i denotes the indexes for s string and tIndex denotes the indexes for t string
                                // and j denotes the indexes for t string
        if (j < 0) return 1; // this means we have found a subsequence as t string is completely exhausted
        if (i < 0) return 0; // this means we have not found a subsequence as s string is exhausted and t string still have charaters

        if (s[i] === t[j]) { 
            return solve(i - 1, j - 1) + solve(i - 1, j);
        } else {
            return solve(i - 1, j);
        }
    };

    return solve(s.length - 1, t.length - 1);
};
