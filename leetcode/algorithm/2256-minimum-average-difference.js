/**
 * 2256. 最小平均差
 *
 * 给你一个下标从 0 开始长度为 n 的整数数组 nums 。
 * 下标 i 处的 平均差 指的是 nums 中 前 i + 1 个元素平均值和 后 n - i - 1 个元素平均值的 绝对差 。两个平均值都需要 向下取整 到最近的整数。
 * 请你返回产生 最小平均差 的下标。如果有多个下标最小平均差相等，请你返回 最小 的一个下标。
 * 注意：
 * 两个数的 绝对差 是两者差的绝对值。
 *  * n 个元素的平均值是 n 个元素之 和 除以（整数除法） n 。
 *  * 0 个元素的平均值视为 0 。
 */
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
  const n = nums.length;
  let totalSum = 0;
  // 计算数组的总和
  for (const num of nums) totalSum += num;
  // 初始化最小平均差和结果下标
  let minDiff = Infinity;
  // 结果下标
  let resultIndex = 0;
  // 前缀和，用于计算左侧平均值
  let prefixSum = 0;
  for (let i = 0; i < n; i++) {
    // 更新前缀和
    prefixSum += nums[i];
    // 计算左侧和右侧的平均值
    const leftAvg = Math.floor(prefixSum / (i + 1));
    const rightAvg = Math.floor((totalSum - prefixSum) / (n - i - 1 || 1));
    // 计算平均差
    const diff = Math.abs(leftAvg - rightAvg);
    if (diff < minDiff) {
      minDiff = diff;
      resultIndex = i;
    }
  }
  return resultIndex;
};
/**
 * 执行用时：20 ms, 在所有 JavaScript 提交中击败了100.00%的用户
 * 内存消耗：76.61 MB, 在所有 JavaScript 提交中击败了-%的用户
 */