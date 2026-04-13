class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       if(s.length !== t.length) return false
    
        const firstWordCount = new Map()
        const secondWordCount = new Map()

        for(let i=0;i<s.length;i++){
            firstWordCount.set(s[i], (firstWordCount.get(s[i]) || 0)+1)
            secondWordCount.set(t[i],(secondWordCount.get(t[i]) || 0)+1)
        }


        for (let [char] of firstWordCount){
            if(firstWordCount.get(char) !== secondWordCount.get(char)){
                return false
            }
        }

        return true
        
    }
}
