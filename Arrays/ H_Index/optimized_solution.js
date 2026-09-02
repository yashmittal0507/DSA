// Optimized Approach - Counting Sort (Recursive Version)
var hIndex = function(citations) {
    const n = citations.length;
    const paperCounts = new Array(n + 1).fill(0);
    
    // Count papers for each citation number
    for (let c of citations) {
        if (c >= n) {
            paperCounts[n]++;
        } else {
            paperCounts[c]++;
        }
    }
    
    // Recursive function to calculate running sum from top to bottom
    function findH(h, totalPapers) {
        if (h < 0) return 0;
        
        const currentTotal = totalPapers + paperCounts[h];
        
        // If we have enough papers, we found the H-Index!
        if (currentTotal >= h) {
            return h;
        }
        
        // Otherwise, move to the next smaller h
        return findH(h - 1, currentTotal);
    }
    
    return findH(n, 0);
};
