var canJump = function(nums) {
    const n = nums.length;
    // -1: unvisited, 0: cannot reach end, 1: can reach end
    const memo = new Array(n).fill(-1);

    function solve(index) {
        // Base case: if we've reached or passed the last index
        if (index >= n - 1) return true;

        // If we've already computed this state, return it
        if (memo[index] !== -1) {
            return memo[index] === 1;
        }

        const maxJump = nums[index];
        // Try jumping anywhere from 1 step up to maxJump steps
        for (let i = 1; i <= maxJump; i++) {
            if (solve(index + i)) {
                memo[index] = 1;
                return true;
            }
        }

        // If no jump leads to the end, mark as false
        memo[index] = 0;
        return false;
    }

    return solve(0);
};
