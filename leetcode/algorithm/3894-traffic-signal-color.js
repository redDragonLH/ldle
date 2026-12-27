/**
 * 3894. 交通信号灯的颜色
 * 给你一个整数 timer，表示交通信号灯上的剩余时间（以秒为单位）。
 * 信号灯遵循以下规则：
 *  * 如果 timer == 0，信号灯为 "Green"
 *  * 如果 timer == 30，信号灯为 "Orange"
 *  * 如果 30 < timer <= 90，信号灯为 "Red"
 * 返回信号灯的当前状态。如果均不满足上述条件，返回 "Invalid"。
 */
/**
 * @param {number} timer
 * @return {string}
 */
var trafficSignal = function(timer) {
    if (timer === 0) return "Green";
    if (timer === 30) return "Orange";
    if (timer > 30 && timer <= 90) return "Red";
    return "Invalid";
};