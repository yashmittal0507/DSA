def minDistance(word1, word2):
    m,n = len(word1),len(word2)
    memo = [[-1]*n for _ in range(m)]

    def wordOperations(word1Index, word2Index):

        if word1Index<0:
            return word2Index+1
        if word2Index<0:
            return word1Index+1

        if memo[word1Index][word2Index]!=-1:
            return memo[word1Index][word2Index]

        if word1[word1Index] == word2[word2Index]:
            result = wordOperations(word1Index-1,word2Index-1)
        
        else:
            insertOps  = wordOperations(word1Index, word2Index - 1)
            deleteOps  = wordOperations(word1Index - 1, word2Index)
            replaceOps = wordOperations(word1Index - 1, word2Index - 1)
            result = 1 + min(insertOps, deleteOps, replaceOps)
            
        memo[word1Index][word2Index] =result
        return result

    return wordOperations(m-1,n-1)
        


        

        

        