class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const history = new Set()
        for (let num of nums){
            if (history.has(num)){
                return true
            }
            history.add(num)
        }
        return false
    }
}
