/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalSquare = function(matrix) {
    
    const rows =matrix.length;
    const columns = matrix[0].length;
    const dir =[[-1,0],[0,-1],[-1,-1]];
    let maxSide =0;

    const findMaxSquare=(i,j)=>{
        if(i<0 || j<0 ||i>=rows||j>=columns||matrix[i][j]==='0'){
            return 0
        }
        let result = Infinity;
        for(const [r,c] of dir){
            let nr = i+r;
            let nc = j+c;
            // we will be checking the top, left and diagonally opposite top cells to check if the the current cell
            // can form a bigger square
            result = Math.min(result,findMaxSquare(nr,nc));

        }
        return result+1
    }
    for(let r=0;r<rows;r++){
        for(let c=0;c<columns;c++){
            maxSide =Math.max(maxSide,findMaxSquare(r,c));
        }
    }
    return maxSide*maxSide

};