var jump = function(nums) {
    const n = nums.length;
    let jumps = 0;
    let currentEnd = 0;
    let farthest = 0;
    
    // We don't need to jump from the last index, so loop until n - 1
    for (let i = 0; i < n - 1; i++) {
        // Find the farthest index we can reach from the current window
        farthest = Math.max(farthest, i + nums[i]);
        
        // When we reach the end of the current jump window
        if (i === currentEnd) {
            jumps++;               // Make a jump
            currentEnd = farthest; // Set the end of the next window
            
            // Optimization: If we can reach the end, no need to check further
            if (currentEnd >= n - 1) {
                break;
            }
        }
    }
    
    return jumps;
};
