class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let prevMap = new Map()

        for (const [index, num] of nums.entries()){
            const diff = target - num
            if(prevMap.has(diff)){
                return [prevMap.get(diff), index]
            }
            prevMap.set(num, index)
        }
    }
}
