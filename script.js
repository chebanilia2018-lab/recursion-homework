'use strict';

// Задание 1. Рекурсивный обход вложенного массива
function showDeepArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      showDeepArray(arr[i]);
    } else {
      console.log(arr[i]);
    }
  }
}

let numbers = [
  1, 2, 3,
  [31, 32, 33],
  4, 5, 6,
  [71, 72, [721, 722, 723]],
  7
];

showDeepArray(numbers);


// Задание 2. Среднее арифметическое
function average(arr) {
  let sum = 0;
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    let value = Number(arr[i]);

    if (!Number.isNaN(value)) {
      sum = sum + value;
      count = count + 1;
    }
  }

  if (count === 0) {
    return 0;
  }

  return sum / count;
}

let mixedArray = [
  'hello', 12, '5', 3,
  null, 'text', 7,
  undefined, 0
];

console.log(average(mixedArray));
