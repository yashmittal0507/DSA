// Brute Force Approach - Recursive Evaluation
var hIndex = function(citations) {
    const n = citations.length;
    
    function checkH(h) {
        // Base case: h = 0 is always valid
        if (h === 0) return 0;
        
        let count = 0;
        for (let i = 0; i < n; i++) {
            if (citations[i] >= h) {
                count++;
            }
        }
        
        // If we have at least h papers with >= h citations
        if (count >= h) {
            return h;
        }
        
        // Otherwise, try the next smaller h
        return checkH(h - 1);
    }
    
    return checkH(n);
};
