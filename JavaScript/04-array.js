// 56. Ek array banao aur uske saare elements print karo.
const fruits = ["Mango", "Banana", "Apple"];
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

// 57. Array ke saare elements ka sum calculate karo.
const nums = [45, 12, 89, 3, 67, 24, 91, 8, 56, 32, 76, 19, 5, 100, 41];

let sum = 0;

nums.forEach((el) => {
  sum = sum + el;
});

console.log("Sum", sum);

// 58. Array mein maximum number find karo.
let maxEl = nums[0];

const maximumNum = nums.reduce((acc, cur) => {
  if (cur > acc) {
    acc = cur;
  }
  return acc;
}, maxEl);
console.log("Max Element", maximumNum);

// 59. Array mein minimum number find karo.
let minEl = nums[0];

const minimumNum = nums.reduce((acc, cur) => {
  if (cur < acc) {
    acc = cur;
  }
  return acc;
}, minEl);
console.log("Min Element", minimumNum);

// 60. Array mein even aur odd numbers count karo.
const result = nums.reduce(
  (acc, cur) => {
    if (cur % 2 == 0) {
      //   acc = { ...acc, evenCount: acc.evenCount + 1 }; ✔
      acc.evenCount++;
    } else {
      //   acc = { ...acc, oddCount: acc.oddCount + 1 }; ✔
      acc.oddCount++;
    }

    return acc;
  },
  { evenCount: 0, oddCount: 0 },
);
console.log("Result", result);

// 61. Array ko reverse karo without using reverse().
const revArr = [];
for (let i = nums.length - 1; i >= 0; i--) {
  revArr.push(nums[i]);
}

console.log("Reverse arr", revArr);

// 62. Array mein kisi particular number ko search karo.
const searchNum = 67;
for (let i = 0; i < nums.length; i++) {
  if (nums[i] === searchNum) {
    console.log(`${nums[i]} found at index ${i}`);
  }
}

// 63. Array mein duplicate elements find karo.
const nums1 = [12, 45, 23, 12, 67, 89, 45, 34, 12, 56, 23, 90];

// 64. Array se duplicate elements remove karo.
// 65. Array ke second largest number ko find karo.
// 66. Array ke second smallest number ko find karo.
// 67. Array ke saare elements ka average calculate karo.
// 68. Array mein positive, negative aur zero numbers count karo.
// 69. Do arrays ko merge karo.
// 70. Array ke elements ko ascending order mein sort karo without using sort().
// 71. Array ke har element ko double karo.
// 72. Array mein ek specific element ki frequency count karo.
// 73. Array se saare zero elements ko end mein move karo.
// 74. Array ke common elements find karo.
// 75. Check karo array palindrome hai ya nahi.
// 76. Array mein missing number find karo (1 se N tak).
// 77. Array ko left side se ek position rotate karo.
// 78. Array ko right side se ek position rotate karo.
// 79. Array ke consecutive elements ka sum calculate karo.
// 80. Ek array mein longest consecutive increasing sequence find karo.
