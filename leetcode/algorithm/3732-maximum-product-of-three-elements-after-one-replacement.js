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
  let len = nums.length;
  let max = 0;
  let now = [-Infinity, -Infinity];
  for (let i = 0; i < len; i++) {
    for (let j = i + 1; j < len; j++) {
      if (Math.abs(nums[i]) > now[0] || Math.abs(nums[j]) > now[1]) {
        max = Math.max(max, Math.abs(nums[i] * nums[j]));
        now[0] = Math.abs(nums[i]);
        now[1] = Math.abs(nums[j]);
      }
    }
  }
  return Math.abs(max * 100000);
};
/**
 * 还是超时，看来双层遍历就是不行
 */
