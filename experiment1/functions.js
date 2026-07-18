"use strict";
//functions
// 1. Parameter Types and Return Types
function add(a, b) {
    return a + b;
}
console.log(add(10, 20));
// 2. Default Parameters
function greet(name = "Guest") {
    console.log("Hello " + name);
}
greet();
greet("Alice");
// 3. Optional Parameters
function introduce(name, age) {
    console.log("Name:", name, "Age:", age);
}
introduce("John");
introduce("David", 25);
// 4. Rest Parameters
function displayMarks(...marks) {
    console.log(marks);
}
displayMarks(90, 85, 95, 100);
//Arrow functions
// 1. Traditional Named Function
function square(num) {
    return num * num;
}
console.log(square(5));
// 2. Arrow Function
const cube = (num) => {
    return num * num * num;
};
console.log(cube(3));
// 3. Shorthand Arrow Function
const double = (num) => num * 2;
console.log(double(8));
