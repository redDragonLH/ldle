/**
 * 3884. 双端字符匹配
 *
 * 给你一个长度为 n 的字符串 s，其中只包含小写英文字母。
 * 返回最小的下标 i，使得 s[i] == s[n - i - 1]。
 * 如果不存在这样的下标，返回 -1。
 */
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
  const n = s.length;
  for (let i = 0; i < n; i++) {
    if (s[i] === s[n - i - 1]) {
      return i;
    }
  }
  return -1;
};
/**
 * 执行用时：3 ms, 在所有 JavaScript 提交中击败了0.00%的用户
 * 内存消耗：59.35 MB, 在所有 JavaScript 提交中击败了9.09%的用户
 */