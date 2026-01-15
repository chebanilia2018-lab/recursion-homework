'use strict';

// #1 Написати рекурсивну функцію showDeepArray, яка проходить по вложених масивах і виводить усі цифри підряд.
// кожна цифра у своєму рядку
// Array.isArray(myItem) - вертає true якщо myItem - масив, та false, якщо ні
function showDeepArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      showDeepArray(arr[i]);
    } else {
      console.log(arr[i]);
    }
  }
}

const myArray = [
  1, 2, 3,
  [31, 32, 33],
  4, 5, 6, 7,
  [71, 72, [721, 722, 723, [7231, 7232, 7233], 724]],
  8, 9
];

showDeepArray(myArray);

// #2 ЗА БАЖАННЯМ. Дано масив з елементами різних типів.
// Створити функцію average яка приймає масив та вираховує середнє арифметичне числових елементів
// або елементів, які можуть бути приведені до number (включно з 0 та '5')
function average(mixed) {
  let sum = 0;
  let count = 0;

  for (let i = 0; i < mixed.length; i++) {

    if (mixed[i] === null || Array.isArray(mixed[i])) {
      continue;
    }

    let value = Number(mixed[i]);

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

// Check:
console.log(
  average(['hello', 12, 'hi', 3, 4, 'another hell', 1, '5', 7, 'end', 0, 'you again?', 8])
); // 5

console.log(
  average([34, 'call me', 23, 'no, call me!', '11', 48, null, 51, {}, 37, undefined, 20, [], 26])
); // 25
