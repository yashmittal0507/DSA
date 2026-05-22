from typing import List
class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        n =len(s)
        wordDicSet = set(wordDict)
        def canBreak(start):
            # Base case (If we are standing at the last character of the string)
            if start == len(s): return True

            # otherwise we will check for every substring with start and end
            for end in range(start+1,n+1):
                prefix = s[start:end]
                if prefix in wordDicSet: #means the word is found,then we will break from here
                    if canBreak(end):# and start looking for the next word
                        return True
            return False
        return canBreak(0)