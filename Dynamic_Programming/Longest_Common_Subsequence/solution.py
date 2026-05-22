class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        #create 2d memo array for memoization
        m,n = len(text1),len(text2)
        memo = [[-1]*n for _ in range(m)]
        print(f"{memo}")
        def lcs(i,j):
            #base case
            if i>=m or j>=n:
                return 0
            #return memoized value first
            if memo[i][j] != -1:
                return memo[i][j]
            
            #case 1
            if(text1[i]==text2[j]):
                #then we will compare the next character in both the strings
                   memo[i][j] = 1+lcs(i+1,j+1)
            #case 2
            else:
                # we will skip the ith character in text 1 and move to the next in text1
                # similarly we will do for jth character in text2 and move to the next in text2
                # and compute from which approach we got the max length
                memo[i][j] = max(lcs(i+1,j),lcs(i,j+1))
            
            return memo[i][j]
        return lcs(0,0)
                
        