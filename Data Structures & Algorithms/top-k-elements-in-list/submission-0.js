class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frequencyMap = new Map()

        for (let num of nums){
            const cur = frequencyMap.get(num) || 0
            frequencyMap.set(num, cur + 1)
        }

        const buckets = Array.from({ length: nums.length + 1 }, () => []);

        for (const [num, freq] of frequencyMap) {
    buckets[freq].push(num);
  }

        let result = [];

        for (let freq = nums.length; freq > 0; freq--) {
            for (let num of buckets[freq]) {
            result.push(num);
            if (result.length === k) {
                return result;
            }
            }
        }

        return result;


    }
}
