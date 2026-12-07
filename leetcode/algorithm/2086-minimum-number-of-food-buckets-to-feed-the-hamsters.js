/**
 * 2086. 喂食仓鼠的最小食物桶数
 *
 * 给你一个下标从 0 开始的字符串 hamsters ，其中 hamsters[i]  要么是：
 *  * 'H' 表示有一个仓鼠在下标 i ，或者
 *  * '.' 表示下标 i 是空的。
 * 你将要在空的位置上添加一定数量的食物桶来喂养仓鼠。如果仓鼠的左边或右边至少有一个食物桶，就可以喂食它。更正式地说，如果你在位置 i - 1 或者 i + 1 放置一个食物桶，就可以喂养位置为 i 处的仓鼠。
 * 在 空的位置 放置食物桶以喂养所有仓鼠的前提下，请你返回需要的 最少 食物桶数。如果无解请返回 -1 。
 */

/**
 * 思路:
 * 1. 遍历字符串，遇到 'H' 时，优先在右边放置食物桶，如果右边不可放，则尝试左边。
 * 2. 如果左右都无法放置食物桶，则返回 -1。
 * 3. 统计放置的食物桶数量并返回。
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
  let n = hamsters.length;
  let buckets = 0;
  let arr = hamsters.split("");
  for (let i = 0; i < n; i++) {
    if (arr[i] === "H" && (i - 1 < 0 || arr[i - 1] !== "B")) {
      if (i + 1 < n && arr[i + 1] === ".") {
        arr[i + 1] = "B";
        buckets++;
      } else if (i - 1 >= 0 && arr[i - 1] === ".") {
        arr[i - 1] = "B";
        buckets++;
      } else if (i - 1 >= 0 && arr[i - 1] === "B") {
        continue;
      } else {
        return -1;
      }
    }
  }
  return buckets;
};
/**
 * 最简单的算法,先在每个仓鼠的右边放置食物桶，如果右边不可放，则尝试左边。
 * 这样就可以保证每个仓鼠都能被喂到，同时使用最少的食物桶。因为右边可能能照顾到两个,左侧放只能照顾一个。
 */