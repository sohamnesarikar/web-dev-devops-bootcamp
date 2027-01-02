// 16. Check karo number positive hai, negative hai ya zero.
const num = 8;
if (num > 0) {
  console.log(`${num} is positive number`);
} else if (num < 0) {
  console.log(`${num} is negative number`);
} else {
  console.log(`${num} is zero`);
}

// 17. Check karo number even hai ya odd.
if (num % 2 == 0) {
  console.log(`${num} is even`);
} else {
  console.log(`${num} is odd`);
}

// 18. User ki age check karo ki woh voting ke liye eligible hai ya nahi.
const age = 26;
if (age >= 18) {
  console.log("Eligible for vote");
} else {
  console.log("Not eligible for vote");
}

// 19. Do numbers mein se greater number print karo.
const a = 15,
  b = 10;

if (a >= b) {
  console.log(`a is greater`);
} else {
  console.log(`b is greater`);
}

// 20. Teen numbers mein se largest number find karo.
const x = 20;
const y = 50;
const z = 10;

if (x >= y && x >= z) {
  console.log(`x is greater`);
} else if (y >= x && y >= z) {
  console.log(`y is greater`);
} else if (z >= x && z >= y) {
  console.log(`z is greater`);
} else {
  console.log(`All are equal`);
}

// 21. Check karo student pass hai ya fail. Passing marks 35 hain.
const marks = 55;
const result = marks >= 35 ? "Pass" : "Fail";
console.log(result);

// 22. Marks ke according grade print karo (A, B, C, D, Fail).
let grade;
if (marks >= 90) {
  grade = "A";
} else if (marks >= 80 && marks < 90) {
  grade = "B";
} else if (marks >= 60 && marks < 80) {
  grade = "C";
} else if (marks >= 35 && marks < 60) {
  grade = "D";
} else {
  grade = "Fail";
}
console.log(`Marks - ${marks} | Grade - ${grade}`);

// 23. Check karo year leap year hai ya nahi.
const year = 2100;
if (year % 400 === 0) {
  console.log("Leap year");
} else if (year % 100 === 0) {
  console.log("Not Leap year");
} else if (year % 4 === 0) {
  console.log("Leap year");
} else {
  console.log("Not Leap year");
}

// 24. Check karo number 5 aur 11 dono se divisible hai ya nahi.
const val = 33;
if (val % 5 === 0 && val % 11 === 0) {
  console.log(`${val} is divisible by both 5 and 11.`);
} else {
  console.log(`${val} is not divisible by both 5 and 11.`);
}

// 25. Check karo character vowel hai ya consonant.
const ch = "i";
if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
  console.log(`${ch} is vowel`);
} else {
  console.log(`${ch} is consonant`);
}

// 26. Check karo person child, teenager, adult ya senior citizen hai.
const age1 = -5;
if (age1 < 0) {
  console.log("Invalid age");
} else if (age1 <= 12) {
  console.log("Child");
} else if (age1 >= 13 && age1 < 18) {
  console.log("teenager");
} else if (age1 >= 18 && age1 < 60) {
  console.log("Adult");
} else {
  console.log("senior citizen");
}

// 27. Electricity bill calculate karo units ke according different rates par.
// 28. Username aur password check karke login success ya failure print karo.
const username = "johndoe12";
const password = "Abcd@261";

if (username === "johndoe12" && password === "Abcd@261") {
  console.log("Welcome John");
} else {
  console.log("Invalid Credentails");
}

// 29. Check karo number 3, 5 ya dono se divisible hai.
const num1 = 30;
if (num1 % 3 === 0 && num1 % 5 === 0) {
  console.log("Divisible by both 3 and 5");
} else if (num1 % 3 === 0) {
  console.log("Divisible by 3");
} else if (num1 % 5 === 0) {
  console.log("Divisible by 5");
} else {
  console.log("Not divisible by 3 or 5");
}

// 30. Shopping amount ke according discount calculate karo.
const ShoppingAmount = 7000;
let discount;
if (ShoppingAmount < 0) {
  console.log("Invalid");
} else if (ShoppingAmount >= 10000) {
  discount = 20;
} else if (ShoppingAmount >= 5000) {
  discount = 10;
} else if (ShoppingAmount >= 2000) {
  discount = 5;
} else {
  discount = 0;
}

const discountValue = ShoppingAmount * (discount / 100);
const FinalValue = ShoppingAmount - discountValue;
console.log("Discount:", discountValue);
console.log("Final Value:", FinalValue);

// 31. Check karo triangle valid hai ya nahi using three angles.
const angle1 = -30;
const angle2 = 90;
const angle3 = 50;
const sumOfAllAngle = angle1 + angle2 + angle3;

if (angle1 <= 0 || angle2 <= 0 || angle3 <= 0) {
  console.log("Invalid Triangle");
} else if (sumOfAllAngle === 180) {
  console.log("Valid Triangle");
} else {
  console.log("Invalid Triangle");
}

// 32. Check karo triangle equilateral, isosceles ya scalene hai.
const side1 = 3;
const side2 = 4;
const side3 = 8;
if (side1 <= 0 || side2 <= 0 || side3 <= 0) {
  console.log("Invalid Triangle");
} else if (
  side1 + side2 <= side3 ||
  side2 + side3 <= side1 ||
  side1 + side3 <= side2
) {
  console.log("Invalid triangle");
} else if (side1 === side2 && side2 === side3) {
  console.log("equilateral");
} else if (side1 === side2 || side2 === side3 || side1 === side3) {
  console.log("isosceles");
} else {
  console.log("scalene");
}

// 33. Check karo number two given numbers ke beech mein hai ya nahi.
const start = 10;
const end = 20;
const number = 9;

if (number < start) {
  console.log(`${number} Outside the range`);
} else if (number >= start && number <= end) {
  console.log(`${number} Within the range`);
} else {
  console.log(`${number} Outside the range`);
}

// 34. Calculator banao jo +, -, *, / operators handle kare.
const operator = "+";
const p = 6;
const q = 2;

switch (operator) {
  case "+":
    console.log("Sum", p + q);
    break;

  case "-":
    console.log("Sub", p - q);
    break;

  case "*":
    console.log("Mul", p * q);
    break;

  case "/":
    console.log("Div", p / q);
    break;

  default:
    console.log("Invalid operator");
}

// 35. ATM withdrawal ke liye balance sufficient hai ya nahi check karo.
const currentBalance = 2000;
const withdrawAmount = 40;

if (withdrawAmount <= 0) {
  console.log("Invalid Withdrawal Amount");
} else if (withdrawAmount > currentBalance) {
  console.log("Insufficient Balance");
} else {
  console.log(
    `Withdrawal Successful, Remaining Balance:- ${currentBalance - withdrawAmount}`,
  );
}
