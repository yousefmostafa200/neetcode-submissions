class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(arr) {
        const nums = {}
        for(let num of arr){
            if(nums[num]){
                return true
            } else {
                nums[num] = true;
            }
        } 
        return false
    }
   
}
