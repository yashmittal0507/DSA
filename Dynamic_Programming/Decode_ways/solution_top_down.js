/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
    // we will solve this problem using recursion
    let dp = {};

    const findDecodingWays = (remainingString) => {
        const n = remainingString.length


        //if(dp[remainingString]) return dp[remainingString] // this gives time limit exceeded error
        if (remainingString in dp) return dp[remainingString] // this search is more efficient
        // base cases of recursion
        let ans = 0 // initializing with 0 as initially there are 0 ways to decode the string
        if (remainingString === '') return 1 // If the remaining string is empty, it means we have decoded the entire string and no more string is left to be decoded, hence it returns a valid 1 way of decoding
        if (remainingString === '0') return 0 // if while decoding, somewhere in the remaining string if we find 0,then there is no more way we can decode further ,hence we return 0

        let oneDigit = remainingString.substring(n - 1)// gives the last digit
        let twoDigit = remainingString.substring(n - 2) // gives the last two digits
        //Now we will start decoding the input string from back,we will first take a single digit from the back and decode the remaining string after removing that one digit
        if (oneDigit !== '0')// need to check if the given oneDigit is a valid oneDigit or not ,should be between 1 to 9
            //findDecodingWays(remainingString-oneDigit);
            ans += findDecodingWays(remainingString.substring(0, n - 1));

        //similarly we will start decoding by taking 2 digits from the back since we are given english alpabets as decoded characters so  which lies between 1 to 26, so from 10 to 26 alphabets have 2 digit equivalent

        if (twoDigit >= 10 && twoDigit <= 26)//need to check if the given twoDigit string is a valid twoDigit or not ,should be between 10 to 26
            //findDecodingWays(remainingString-twoDigit)
            ans += findDecodingWays(remainingString.substring(0, n - 2));
        dp[remainingString] = ans;
        return ans
    }

    return findDecodingWays(s)
};