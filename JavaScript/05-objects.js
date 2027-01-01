// 81. Ek student object banao jisme name, age aur marks properties ho.
const student = {
  name: "John doe",
  age: 13,
  marks: 83,
};
console.log(student);

// 82. Student object ki saari properties print karo.
console.log(student.name);
console.log(student.age);
console.log(student["marks"]);

// 83. Student object mein ek nayi property add karo.
student.isPass = true;

// 84. Existing object ki age update karo.
student.age = 14;
console.log(student);

// 85. Object se ek particular property delete karo.
delete student.isPass;
console.log(student);
