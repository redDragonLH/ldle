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
 * 子序列不是子字符串，子序列可以通过删除某些字符得到，不要求连续
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
    let end = t.length-s.length;
    for (let i = 0; i <= end; i++) {
        let wrongSt = 0
        for (let k = 0; k < s.length; k++) {
            if (s[k] !== t[i + k]) {
                wrongSt++;
                if (wrongSt > 1) break;
            }
        }
        if (wrongSt <= 1) return true;
    }
    return false;
};
