/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    const originalColor = image[sr][sc];
    const rows = image.length;
    const columns =image[0].length;

    let queue=[];
    if(originalColor === color){
        return image
    }
    queue.push([sr,sc]);
    let dir =[[1,0],[-1,0],[0,1],[0,-1]];
    while(queue.length){
        const [row,col] =queue.shift();
        image[row][col]=color;
        for(const [dr,dc] of dir){
            const nr =row+dr;
            const nc = col+dc;

            if(nr>=0 && nc>=0 && nr<rows && nc<columns && image[nr][nc]===originalColor){
                queue.push([nr,nc])
            }
        }
    }
    return image
};