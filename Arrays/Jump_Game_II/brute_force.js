var jump = function(nums) {
    const n = nums.length;
    // Memoization array, initialized with -1
    const memo = new Array(n).fill(-1);
    
    function solve(index) {
        // Base case: If we reach or pass the last index, 0 jumps are needed
        if (index >= n - 1) {
            return 0;
        }
        
        // If already computed, return the cached result
        if (memo[index] !== -1) {
            return memo[index];
        }
        
        const maxJump = nums[index];
        let minJumps = Infinity;
        
        // Try all possible jumps from the current index
        for (let i = 1; i <= maxJump; i++) {
            // Calculate jumps needed from the next position
            const jumpsNeeded = solve(index + i);
            
            // If the next position can reach the end, update minJumps
            if (jumpsNeeded !== Infinity) {
                minJumps = Math.min(minJumps, 1 + jumpsNeeded);
            }
        }
        
        // Store the result in memo and return
        memo[index] = minJumps;
        return minJumps;
    }
    
    return solve(0);
};
