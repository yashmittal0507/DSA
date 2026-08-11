// ============================================
// Brute Force — Recursive DFS (Top-Down)
// ============================================
var countComponents = function (n, edges) {
   let adjList = {};
   let visited = new Set();
   let count=0;

   for(const [u, v] of edges){
       if(!adjList[u]){
           adjList[u] = [];
       }
       if(!adjList[v]){
           adjList[v] = [];
       }
       adjList[u].push(v);
       adjList[v].push(u);
   }
   
   const dfs =(node) => {
      visited.add(node);
      for(const neighbor of adjList[node]){
         if(!visited.has(neighbor)){
            dfs(neighbor);
         }
      }
   }

   for(let i = 0; i < n; i++){
      if(!visited.has(i)){
         dfs(i);
         count++;
      }
   }

   console.log(adjList);
   return count;
};

// ============================================
// Brute Force — Iterative DFS
// ============================================
var countComponentsIterative = function (n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }

    const visited = new Array(n).fill(false);
    let count = 0;

    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            const stack = [i];
            visited[i] = true;
            while (stack.length > 0) {
                const node = stack.pop();
                for (const neighbor of adj[node]) {
                    if (!visited[neighbor]) {
                        visited[neighbor] = true;
                        stack.push(neighbor);
                    }
                }
            }
            count++;
        }
    }

    return count;
};