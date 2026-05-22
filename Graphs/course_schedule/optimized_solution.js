// Course Schedule - LeetCode 207
// Optimized Approach: BFS — Kahn's Algorithm (Topological Sort)
// Time: O(V + E) | Space: O(V + E)

var canFinish = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    // adjList[i] = list of courses you can take AFTER completing course i
    const adjList = Array.from({ length: numCourses }, () => []);

    // Step 2: Compute in-degree (number of prerequisites for each course)
    const inDegree = new Array(numCourses).fill(0);

    for (const [course, prereq] of prerequisites) {
        // prereq → course (prereq must be done before course)
        adjList[prereq].push(course);
        // course has one more incoming edge (one more prerequisite)
        inDegree[course]++;
    }

    // Step 3: Add all courses with 0 prerequisites to the queue
    // These are the courses we can take RIGHT NOW
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }

    // Step 4: Process courses using BFS
    let processedCount = 0; // tracks how many courses we've been able to "take"

    while (queue.length > 0) {
        // Take a course that has no remaining prerequisites
        const current = queue.shift();
        // We've successfully "taken" this course
        processedCount++;

        // For each course that depends on the current course
        for (const neighbor of adjList[current]) {
            // One of its prerequisites is now fulfilled, reduce in-degree
            inDegree[neighbor]--;
            // If ALL prerequisites are now fulfilled, this course can be taken
            if (inDegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }

    // Step 5: If we processed all courses, no cycle exists
    // If processedCount < numCourses, some courses are stuck in a cycle
    return processedCount === numCourses;
};
