/*
[Leetcode 509. Fibonacci Number](https://leetcode.com/problems/fibonacci-number/description/?envType=problem-list-v2&envId=dynamic-programming)

The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is,

F(0) = 0, F(1) = 1
F(n) = F(n - 1) + F(n - 2), for n > 1.
Given n, calculate F(n).


*/
/**
 * @param {number} n
 * @return {number}
 */
// This is a bottom up approach solved using iteration
var fib = function (n) {
    let fibSeries = [0, 1] // Storing the base cases here;
    for (let i = 2; i <= n; i++) {
        fibSeries[i] = fibSeries[i - 1] + fibSeries[i - 2];
    }
    return fibSeries[n]
};