/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    if (needle === "") return 0;
    
    // Loop through each possible starting position in haystack
    const limit = haystack.length - needle.length;
    
    for (let i = 0; i <= limit; i++) {
        let match = true;
        
        // Check if the substring matches the needle character by character
        for (let j = 0; j < needle.length; j++) {
            if (haystack[i + j] !== needle[j]) {
                match = false;
                break;
            }
        }
        
        // If we found a full match, return the starting index
        if (match) {
            return i;
        }
    }
    
    // If no match is found, return -1
    return -1;
};

module.exports = strStr;
