/**
 * 305. Number of Islands II
 * Optimized — Union-Find (Disjoint Set Union)
 *
 * Time:  O(k × α(m×n)) ≈ O(k) where k = positions.length
 * Space: O(m × n)
 *
 * @param {number} m
 * @param {number} n
 * @param {number[][]} positions
 * @return {number[]}
 */

const findParent = (x, parent) => {
    if (parent[x] !== x) {
        parent[x] = findParent(parent[x], parent) // path compression
    }
    return parent[x]
}

const union = (x, y, parent, rank) => {

    const rootX = findParent(x, parent);
    const rootY = findParent(y, parent);

    if (rootX === rootY) { // this means both are in the same group
        return false
    }
    if (rank[rootX] > rank[rootY]) {
        parent[rootY] = rootX
    }
    else if (rank[rootY] > rank[rootX]) {
        parent[rootX] = rootY;
    }
    else {
        parent[rootY] = rootX;
        rank[rootX]++
    }
    return true
}


var numIslands2 = function (m, n, positions) {
    const parent = new Array(m * n).fill(-1);
    const rank = new Array(m * n).fill(0);
    const result = [];
    let count = 0;
    const dir = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    for (const [r, c] of positions) {
        const id = generateID(r, c, n);
        if (parent[id] !== -1) {
            result.push(count)
            continue;
        }
        parent[id] = id;
        count += 1;

        for (const [dr, dc] of dir) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue; // bounds check
            const nid = generateID(nr, nc, n);
            if (parent[nid] !== -1) { // it means the neighbour is the land and not water
                if (union(id, nid, parent, rank)) {
                    count--;
                }
            }
        }
        result.push(count)


    }
    return result
};


const generateID = (r, c, n) => r * n + c

// ==================== TEST CASES ====================

function runTests() {
    const testCases = [
        // Example 1: Basic — new islands, one merge
        {
            m: 3, n: 3,
            positions: [[0,0], [0,1], [1,2], [2,1]],
            expected: [1, 1, 2, 3]
        },
        // Example 2: Single cell grid
        {
            m: 1, n: 1,
            positions: [[0,0]],
            expected: [1]
        },
        // Duplicate position — count should not change
        {
            m: 3, n: 3,
            positions: [[0,0], [0,0]],
            expected: [1, 1]
        },
        // All 4 cells form one island (merging chain)
        {
            m: 2, n: 2,
            positions: [[0,0], [0,1], [1,0], [1,1]],
            expected: [1, 1, 1, 1]
        },
        // Merging 3 separate islands with one cell
        {
            m: 3, n: 3,
            positions: [[0,0], [0,2], [1,1], [0,1]],
            expected: [1, 2, 3, 1]
        },
        // Linear chain: filling a 1×5 grid out of order
        {
            m: 1, n: 5,
            positions: [[0,0], [0,4], [0,2], [0,1], [0,3]],
            expected: [1, 2, 3, 2, 1]
        },
        // Isolated islands — no merging at all
        {
            m: 3, n: 3,
            positions: [[0,0], [0,2], [2,0], [2,2]],
            expected: [1, 2, 3, 4]
        },
        // Single row, sequential
        {
            m: 1, n: 3,
            positions: [[0,0], [0,1], [0,2]],
            expected: [1, 1, 1]
        },
        // Larger grid with multiple merges
        {
            m: 3, n: 3,
            positions: [[0,0], [2,2], [1,1], [0,1], [2,1], [1,2], [1,0]],
            expected: [1, 2, 3, 2, 1, 1, 1]
        },
    ];

    let allPassed = true;

    for (let i = 0; i < testCases.length; i++) {
        const { m, n, positions, expected } = testCases[i];
        const result = numIslands2(m, n, positions);
        const passed = JSON.stringify(result) === JSON.stringify(expected);

        if (passed) {
            console.log(`✅ Test ${i + 1} PASSED`);
        } else {
            console.log(`❌ Test ${i + 1} FAILED`);
            console.log(`   Input:    m=${m}, n=${n}, positions=${JSON.stringify(positions)}`);
            console.log(`   Expected: ${JSON.stringify(expected)}`);
            console.log(`   Got:      ${JSON.stringify(result)}`);
            allPassed = false;
        }
    }

    console.log(allPassed ? '\n🎉 All tests passed!' : '\n⚠️  Some tests failed.');
}

runTests();
