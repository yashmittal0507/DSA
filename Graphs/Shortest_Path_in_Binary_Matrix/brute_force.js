function shortestPathBinaryMatrix(grid) {
    const n = grid.length;
    
    if (grid[0][0] === 1 || grid[n-1][n-1] === 1) {
        return -1;
    }
    
    if (n === 1) {
        return 1;
    }
    
    const directions = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1]
    ];
    
    let minPath = Infinity;
    const visited = Array(n).fill(0).map(() => Array(n).fill(false));
    
    function dfs(row, col, pathLength) {
        if (row === n - 1 && col === n - 1) {
            minPath = Math.min(minPath, pathLength);
            return;
        }
        
        if (pathLength >= minPath) {
            return;
        }
        
        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;
            
            if (newRow >= 0 && newRow < n && 
                newCol >= 0 && newCol < n && 
                grid[newRow][newCol] === 0 && 
                !visited[newRow][newCol]) {
                
                visited[newRow][newCol] = true;
                dfs(newRow, newCol, pathLength + 1);
                visited[newRow][newCol] = false;
            }
        }
    }
    
    visited[0][0] = true;
    dfs(0, 0, 1);
    
    return minPath === Infinity ? -1 : minPath;
}
