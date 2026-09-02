/**
 * 134. Gas Station — Optimized (Greedy Single Pass)
 *
 * Key insight: If you can't reach station f from station s,
 * no station between s and f can be a valid start either.
 *
 * Time:  O(N)
 * Space: O(1)
 */
var canCompleteCircuit = function(gas, cost) {
    const n = gas.length;
    let totalTank = 0;
    let currentTank = 0;
    let startStation = 0;

    for (let i = 0; i < n; i++) {
        const net = gas[i] - cost[i];
        totalTank += net;
        currentTank += net;

        if (currentTank < 0) {
            startStation = i + 1;
            currentTank = 0;
        }
    }

    return totalTank >= 0 ? startStation : -1;
};
