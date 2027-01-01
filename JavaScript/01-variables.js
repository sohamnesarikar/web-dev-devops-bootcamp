//1. Do variables a aur b banao aur unka sum print karo.
let a = 10;
let b = 5;
console.log(a + b);

// 2. Do numbers ka subtraction calculate karo.
console.log(a - b);

// 3. Do numbers ka multiplication calculate karo.
console.log(a * b);

// 4. Do numbers ka division calculate karo.
console.log(a / b);

// 5. Ek variable mein age store karo aur usse print karo.
const age = 25;
console.log(age);

// 6. Celsius temperature ko Fahrenheit mein convert karo.
const celcius = 30;
const Fahrenheit = (celcius * 9) / 5 + 32;
console.log("Fahrenheit", Fahrenheit);

// 7. Rectangle ki length aur width se area calculate karo.
const length = 10;
const width = 7;
console.log("area of rectangle", length * width);

// 8. Circle ka radius lekar area calculate karo.
let r = 7;
const PI = 3.14;
console.log("area of circle", PI * r * r);

// 9. Ek number ka square aur cube calculate karo.
const value = 5;
let square = value * value;
let cube = Math.pow(value, 3);
console.log("square", square);
console.log("cube", cube);

// 10. Teen variables mein three subjects ke marks store karke total aur average calculate karo.
const science = 75;
const maths = 69;
const history = 81;
const totalMarks = science + maths + history;

const avarage = totalMarks / 3;
console.log("avarage", avarage);

// 11. Ek variable mein seconds store karo aur minutes mein convert karo.
const seconds = 180;
const minutes = seconds / 60;
console.log("seconds to minutes", minutes);

// 12. Do variables ki values swap karo.
let num1 = 10;
let num2 = 20;
let temp;

temp = num1;
num1 = num2;
num2 = temp;
console.log("After swap", num1, num2);

// 13. Ek product ki price aur quantity lekar total bill calculate karo.
const controllerPrice = 5300;
const quantity = 2;

const totalBill = controllerPrice * quantity;
console.log("Total bill", totalBill);

// 14. Ek employee ki monthly salary lekar annual salary calculate karo.
const monthlySalary = 36500;
const anualSalary = 12 * monthlySalary;
console.log("Anual salary", anualSalary);

// 15. Ek number ka remainder find karo.
let num = 25;
let rem = num % 3;
console.log("rem", rem);
