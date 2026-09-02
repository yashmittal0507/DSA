var canJump = function(nums) {
    // Keeps track of the maximum index we can currently reach
    let maxReachable = 0;
    
    for (let i = 0; i < nums.length; i++) {
        // If the current index is beyond our max reach, we can't move forward
        if (i > maxReachable) {
            return false;
        }
        
        // Update max reach based on the current position + jump capacity
        maxReachable = Math.max(maxReachable, i + nums[i]);
        
        // Optimization: If we can already reach the last index, early return
        if (maxReachable >= nums.length - 1) {
            return true;
        }
    }
    
    return true;
};
