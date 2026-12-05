/**
 * 3561. 移除相邻字符
 *
 * 给你一个由小写英文字母组成的字符串 s。
 * 你 必须 在字符串 s 中至少存在两个 连续 字符时，反复执行以下操作：
 *  * 移除字符串中 最左边 的一对按照字母表 连续 的相邻字符（无论是按顺序还是逆序，例如 'a' 和 'b'，或 'b' 和 'a'）。
 *  * 将剩余字符向左移动以填补空隙。
 * 当无法再执行任何操作时，返回最终的字符串。
 * 注意：字母表是循环的，因此 'a' 和 'z' 也视为连续。
 */

/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const stack = [];
  for (const c of s) {
    if (stack.length > 0) {
      const d = Math.abs(
        c.charCodeAt(0) - stack[stack.length - 1].charCodeAt(0),
      );
      // d === 1: 如 'a'/'b'；d === 25: 循环字母表 'a'/'z'
      if (d === 1 || d === 25) {
        stack.pop();
        continue;
      }
    }
    stack.push(c);
  }
  return stack.join("");
};
