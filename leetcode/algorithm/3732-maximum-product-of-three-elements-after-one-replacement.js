/**
 * 3732. 一次替换后的三元素最大乘积
 *
 * 给你一个整数数组 nums。
 * 你 必须 将数组中的 恰好一个 元素替换为范围 [-105, 105]（包含边界）内的 任意 整数。
 * 在进行这一替换操作后，请确定从修改后的数组中选择 任意三个互不相同的下标 对应的元素所能得到的 最大乘积 。
 * 返回一个整数，表示可以达到的 最大乘积 。
 */
/**
 * 感觉需要分类讨论吧，或者找两个绝对值乘积最大的数，然后再用10^5的绝对值乘这个成绩
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  nums.sort((a, b) => a - b);
  // 应该有三个点位，最大最小。最大第二大，最小第二小，这三个之中应该有结果
  let result = Math.max(
    Math.abs(nums[nums.length - 1]) * Math.abs(nums[nums.length - 2]),
    Math.abs(nums[0]) * Math.abs(nums[1]),
    Math.abs(nums[0]) * Math.abs(nums[nums.length - 1]),
  );

  return Math.abs(result * 100000);
};
/**
 * 执行用时 :179 ms, 在所有 JavaScript 提交中击败了33.33%的用户
 * 内存消耗 :85.91 MB, 在所有 JavaScript 提交中击败了00.00%的用户
 */
