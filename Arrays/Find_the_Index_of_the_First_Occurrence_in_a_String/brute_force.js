/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    if (needle === "") return 0;
    
    const limit = haystack.length - needle.length;
    
    for (let i = 0; i <= limit; i++) {
        const window = haystack.substring(i, i + needle.length);
        
        if (window === needle) {
            return i;
        }
    }
    
    return -1;
};

module.exports = strStr;
