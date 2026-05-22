// Course Schedule - LeetCode 207
// Brute Force Approach: DFS Cycle Detection (Three-State)
// Time: O(V + E) | Space: O(V + E)

var canFinish = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    // adjList[i] = list of courses that depend on course i (courses you can take AFTER course i)
    const adjList = Array.from({ length: numCourses }, () => []);
    for (const [course, prereq] of prerequisites) {
        // prereq must be done before course, so edge: prereq → course
        adjList[prereq].push(course);
    }

    // Step 2: State array — 0: unvisited, 1: in_progress (on current path), 2: completed
    const state = new Array(numCourses).fill(0);

    // DFS function: returns true if a CYCLE is detected
    const hasCycle = (node) => {
        // Mark this node as "currently being explored" (on our DFS path)
        state[node] = 1;

        // Explore all neighbors (courses that depend on this course)
        for (const neighbor of adjList[node]) {
            // If neighbor is IN_PROGRESS → we've come back to a node on our current path → CYCLE!
            if (state[neighbor] === 1) return true;

            // If neighbor is UNVISITED → explore it
            if (state[neighbor] === 0) {
                // If exploring the neighbor finds a cycle, propagate the result up
                if (hasCycle(neighbor)) return true;
            }
            // If state[neighbor] === 2 (COMPLETED) → skip it, already verified safe
        }

        // All neighbors explored, no cycle found from this node
        // Mark as COMPLETED so we don't re-explore it later
        state[node] = 2;
        return false; // No cycle
    };

    // Step 3: Try DFS from every unvisited course (handles disconnected graphs)
    for (let i = 0; i < numCourses; i++) {
        // Only start DFS from unvisited nodes
        if (state[i] === 0) {
            // If any DFS finds a cycle, we can't finish all courses
            if (hasCycle(i)) return false;
        }
    }

    // Step 4: No cycle found anywhere → all courses can be finished
    return true;
};
