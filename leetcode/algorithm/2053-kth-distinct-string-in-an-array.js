/**
 * 2053. 数组中第 K 个独一无二的字符串
 *
 * 独一无二的字符串 指的是在一个数组中只出现过 一次 的字符串。
 * 给你一个字符串数组 arr 和一个整数 k ，请你返回 arr 中第 k 个 独一无二的字符串 。如果 少于 k 个独一无二的字符串，那么返回 空字符串 "" 。
 * 注意，按照字符串在原数组中的 顺序 找到第 k 个独一无二字符串。
 */
/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
  let map = new Map();
  for (let str of arr) {
    map.set(str, (map.get(str) || 0) + 1);
  }
  let distinct = [];
  for (let str of arr) {
    if (map.get(str) === 1) {
      distinct.push(str);
    }
  }
  return distinct[k - 1] || "";
};
/**
 * 执行用时 :6 ms, 在所有 JavaScript 提交中击败了33.33%的用户
 * 内存消耗 :65.68 MB, 在所有 JavaScript 提交中击败了0.00%的用户
 */