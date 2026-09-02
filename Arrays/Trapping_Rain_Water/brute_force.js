// LeetCode 42: Trapping Rain Water — Brute Force (Prefix Max Arrays)
// Time: O(n), Space: O(n)

var trap = function (height) {
    let n = height.length;
    if (n === 0) return 0;

    let leftMax = new Array(n);
    let rightMax = new Array(n);

    // Build leftMax: leftMax[i] = max height from 0 to i
    leftMax[0] = height[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }

    // Build rightMax: rightMax[i] = max height from i to n-1
    rightMax[n - 1] = height[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }

    // Calculate total trapped water
    let totalWater = 0;
    for (let i = 0; i < n; i++) {
        totalWater += Math.min(leftMax[i], rightMax[i]) - height[i];
    }

    return totalWater;
};
