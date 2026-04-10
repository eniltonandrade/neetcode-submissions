class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
          const result = []
      for (let i = 0; i < nums.length; i++){
        let product 
        for (let x = 0; x < nums.length; x++){
           if (x ===i ) continue
           if(product === undefined){
            product = nums[x]
           }else{
            product = product * nums[x]
           }
        }
        result.push(product)
      }
      return result
    }
}
