/**
 * 134. Gas Station — Brute Force
 *
 * Try every station as a starting point and simulate the full circular trip.
 *
 * Time:  O(N²)
 * Space: O(1)
 */
var canCompleteCircuit = function(gas, cost) {
    const n = gas.length;

    for (let i = 0; i < n; i++) {
        let tank = 0;
        let canComplete = true;

        for (let j = 0; j < n; j++) {
            const station = (i + j) % n;
            tank += gas[station] - cost[station];

            if (tank < 0) {
                canComplete = false;
                break;
            }
        }

        if (canComplete) {
            return i;
        }
    }

    return -1;
};
