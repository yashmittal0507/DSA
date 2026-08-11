/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function(nums) {
    let paddedNums = [1,...nums,1];
    const n = paddedNums.length;

    let memo = Array.from({length:n},()=>new Array(n).fill(-1));

    const solve =(leftIndex,rightIndex)=>{
        // baseCase
        if(rightIndex-leftIndex<=1) return 0
        /* we will pick balloons one by one considering them as last to burst starting from index+1 and remaining the  balloons we will burst first between index+1 and the right most index */
        if(memo[leftIndex][rightIndex]!==-1){
            return memo[leftIndex][rightIndex]
        }
        let maxCoins =0
        for(let last=leftIndex+1;last<rightIndex;last++){
            let coins = paddedNums[leftIndex]*paddedNums[last]*paddedNums[rightIndex]+solve(leftIndex,last)+solve(last,rightIndex);
            maxCoins = Math.max(coins,maxCoins);

        }
        memo[leftIndex][rightIndex]=maxCoins;
        return maxCoins
    }

    return solve(0,n-1)
    
};