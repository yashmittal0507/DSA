/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function(board) {
    // we will solve using BFS
    const rows = board.length;
    const columns = board[0].length;
    let queue=[];
    const dir =[[1,0],[-1,0],[0,1],[0,-1]];
    const bfs=(row,col)=>{
        queue.push([row,col]);
        board[row][col]='T';

        while(queue.length){
            const [r,c]=queue.shift();
            for(const [dr,dc] of dir){
                const nr = r+dr;
                const nc = c+dc;
                if(nr>=0 && nc>=0 && nr<rows && nc<columns && board[nr][nc]==="O"){
                    board[nr][nc]='T'
                    queue.push([nr,nc])
                }
            }
        }
    }

    for(let r=0;r<rows;r++){
        if(board[r][0]==="O"){
            bfs(r,0); 
        }
        if(board[r][columns-1]==="O"){
            bfs(r,columns-1)
        }
    }
    for(let c=0;c<columns;c++){
        if(board[0][c]==="O"){
            bfs(0,c)
        }
        if(board[rows-1][c]==="O"){
            bfs(rows-1,c)
        }
    }

    for(let row=0;row<rows;row++){
        for(let col=0;col<columns;col++){
            if(board[row][col]==="O"){
                board[row][col]='X'
            }
            else if(board[row][col]==='T'){
                board[row][col]="O"
            }
        }
    }
    return board
};