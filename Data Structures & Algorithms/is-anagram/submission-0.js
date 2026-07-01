class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let arr1 = s.split("").sort().join('');
        let arr2 = t.split("").sort().join('');
        console.log(arr1,arr2);
        if (s.length !== t.length) {
            return false
        }
        
        return arr1 == arr2
    }
}
