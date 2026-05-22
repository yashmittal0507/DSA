# Course Schedule - LeetCode 207
# Optimized Approach: BFS — Kahn's Algorithm (Topological Sort)
# Time: O(V + E) | Space: O(V + E)

from collections import deque

def canFinish(numCourses, prerequisites):
    # Step 1: Build adjacency list
    adj_list = [[] for _ in range(numCourses)]
    # Step 2: Compute in-degree
    in_degree = [0] * numCourses

    for course, prereq in prerequisites:
        adj_list[prereq].append(course)
        in_degree[course] += 1

    # Step 3: Queue all courses with 0 prerequisites
    queue = deque()
    for i in range(numCourses):
        if in_degree[i] == 0:
            queue.append(i)

    # Step 4: BFS processing
    processed_count = 0

    while queue:
        current = queue.popleft()
        processed_count += 1

        for neighbor in adj_list[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # Step 5: Check if all courses were processed
    return processed_count == numCourses
