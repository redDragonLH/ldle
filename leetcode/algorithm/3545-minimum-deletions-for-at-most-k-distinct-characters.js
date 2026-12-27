/**
 * 3545. 不同字符数量最多为 K 时的最少删除数
 *
 * 给你一个字符串 s（由小写英文字母组成）和一个整数 k。
 * 你的任务是删除字符串中的一些字符（可以不删除任何字符），使得结果字符串中的 不同字符数量 最多为 k。
 * 返回为达到上述目标所需删除的 最小 字符数量。
 */
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function (s, k) {
  let len = s.length;
  let freq = {};
  for (let char of s) {
    freq[char] = (freq[char] || 0) + 1;
  }
  let counts = Object.values(freq).sort((a, b) => a - b);

  while (counts.length > k) {
    let key = Object.keys(freq).find((key) => freq[key] === counts[0]);
    s = s.replace(new RegExp(key, "g"), "");
    counts.shift();
    delete freq[key];
  }
  return len - s.length;
};
/**
 * 执行用时：11 ms, 在所有 JavaScript 提交中击败了33.33%的用户
 * 内存消耗：67.31 MB, 在所有 JavaScript 提交中击败了16.67%的用户
 */