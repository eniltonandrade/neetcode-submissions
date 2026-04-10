class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false
        }

        const count1 = new Map();
        const count2 = new Map();

if (s.length !== t.length) return false;

  const count = new Map();

  for (const c of s) {
    count.set(c, (count.get(c) || 0) + 1);
  }

  for (const c of t) {
    if (!count.has(c)) return false;

    count.set(c, count.get(c) - 1);

    if (count.get(c) === 0) {
      count.delete(c);
    }
  }

  return count.size === 0;

    }
}
