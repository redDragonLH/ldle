/**
 * 2295. 替换数组中的元素
 *
 * 给你一个下标从 0 开始的数组 nums ，它包含 n 个 互不相同 的正整数。请你对这个数组执行 m 个操作，在第 i 个操作中，你需要将数字 operations[i][0] 替换成 operations[i][1] 。
 * 题目保证在第 i 个操作中：
 *  * operations[i][0] 在 nums 中存在。
 *  * operations[i][1] 在 nums 中不存在。
 * 请你返回执行完所有操作后的数组。
 */
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
  const indexMap = new Map();
  for (let i = 0; i < nums.length; i++) {
    indexMap.set(nums[i], i);
  }
  for (const [oldVal, newVal] of operations) {
    const index = indexMap.get(oldVal);
    nums[index] = newVal;
    indexMap.delete(oldVal);
    indexMap.set(newVal, index);
  }
  return nums;
};
/**
 * 这是简单题啊
 * 执行用时：52 ms, 在所有 JavaScript 提交中击败了100.00%的用户
 * 内存消耗：111.35 MB, 在所有 JavaScript 提交中击败了33.33%的用户
 */
