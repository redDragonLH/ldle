/**
 * 3983. 一次替换后的子序列
 *
 * 给你两个由小写英文字母组成的字符串 s 和 t。
 * 你最多可以选择 s 中的一个下标，并将该下标处的字符 替换 为任意小写英文字母。
 * 如果可以使 s 成为 t 的一个 子序列，则返回 true；否则返回 false。
 * 子序列 是指通过删除另一个字符串中的某些字符或不删除任何字符，并且不改变剩余字符相对顺序后得到的字符串。
 */
/**
 * 从头匹配 s 和 t，记录匹配到的位置，判断是否可以通过一次替换使 s 成为 t 的子序列。
 *
 * 子序列不是子字符串，子序列可以通过删除某些字符得到，不要求连续,那算法就不能判断连续了,那怎么不连续的判断呢
 * 可以通过双指针的方法，一个指针遍历 s，一个指针遍历 t，遇到相同字符就同时移动，否则只移动 t 的指针，记录不匹配的次数，判断是否可以通过一次替换使 s 成为 t 的子序列。
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  let i = 0,
    j = 0;
  let replaced = false;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) {
      i++;
      j++;
    } else if (!replaced) {
      replaced = true;
      i++;
      j++;
    } else {
      j++;
    }
  }
  return i === s.length;
};
/**
 * 失败
 */


var canMakeSubsequence = function (s, t) {
  if (s.length > t.length) {
    return false;
  }

  let a = -1;
  let b = -1;

  for (const ch of s) {
    while (b + 1 < t.length && t[b + 1] !== ch) {
      b++;
    }
    b = Math.min(a + 1, b + 1);

    while (a + 1 < t.length && t[a + 1] !== ch) {
      a++;
    }
    a++;

    if (b >= t.length) {
      return false;
    }
  }

  return true;
};
