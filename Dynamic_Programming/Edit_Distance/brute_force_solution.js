/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {


    const wordOperations = (word1Index, word2Index) => {

        if (word1Index < 0) {
            /* this  means there are still characters left in word 2 ,so only way to match both word1 and word2 is
             is insert all the remaining characters of word2 into word1*/
            return word2Index + 1 // since word2Index is 0 indexed so  we add +1 no of insert operations is equivalent to the characters left in word 2
        }

        if (word2Index < 0) {
            /* this  means there are still characters left in word 1 and word 2 is completely traversed ,so only way to match both word1 and word2 is
             is delete all the remaining characters of word2 into word1*/
            return word1Index + 1 // since word1Index is 0 indexed so we add +1  and need to perform delete operation for all the remaining chars in word1
        }

        if (word1[word1Index] === word2[word2Index]) {
            return wordOperations(word1Index - 1, word2Index - 1)
        }

        // now we will do all the 3 operations

        //insert

        const insertOps = wordOperations(word1Index, word2Index - 1)

        // delete
        const deleteOps = wordOperations(word1Index - 1, word2Index)

        // replace

        const replaceOps = wordOperations(word1Index - 1, word2Index - 1)

        return 1 + Math.min(insertOps, deleteOps, replaceOps)




    }
    return wordOperations(word1.length - 1, word2.length - 1)

};

console.log(minDistance("horse", "ros"));           // Expected: 3
console.log(minDistance("intention", "execution")); // Expected: 5