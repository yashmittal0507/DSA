/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function(nums) {
    let paddedNums = [1,...nums,1];
    console.log(paddedNums);

    const n = paddedNums.length;

    const solve =(leftIndex,rightIndex)=>{
        if(rightIndex-leftIndex<=1) return 0
        /* we will pick balloons one by one considering them as last to burst starting from index+1 
        and remaining the  balloons we will burst first between index+1 and the right most index */
        let maxCoins =0
        for(let last=leftIndex+1;last<rightIndex;last++){
            let coins = paddedNums[leftIndex]*paddedNums[last]*paddedNums[rightIndex]+solve(leftIndex,last)+solve(last,rightIndex);
            maxCoins = Math.max(coins,maxCoins);

        }
        return maxCoins
    }

    return solve(0,n-1)
    
};