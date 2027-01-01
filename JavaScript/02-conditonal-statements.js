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
