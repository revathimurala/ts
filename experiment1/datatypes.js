"use strict";
// datatypes
// 1. Number
let age = 21;
let price = 99.99;
console.log(age, price);
// 2. String
let fname = "John";
let city = "Hyderabad";
console.log(fname, city);
// 3. Boolean
let isStudent = true;
let isLoggedIn = false;
console.log(isStudent, isLoggedIn);
// 4. Any
let data = "Hello";
data = 100;
console.log(data);
// 5. Unknown
let value = "TypeScript";
console.log(value);
if (typeof value === "string")
    console.log(value.toUpperCase());
// 6. Array
let numbers = [10, 20, 30];
numbers.push(40);
console.log(numbers);
// 7. Tuple
let student = [101, "Alice"];
student[0] = 102;
console.log(student);
// 8. Enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let color = Color.Green;
console.log(color);
// 9. Object
let person = { name: "David", age: 25 };
person.age = 26;
console.log(person);
// 10. Union
let id = 101;
id = "EMP101";
console.log(id);
// 11. Literal
let direction = "left";
direction = "right";
console.log(direction);
// 12. Void
function greet() { console.log("Hello"); }
greet();
console.log("Void function executed");
// 13. Null
let emptyValue = null;
console.log(emptyValue);
console.log(typeof emptyValue);
// 14. Undefined
let notAssigned = undefined;
console.log(notAssigned);
console.log(typeof notAssigned);
// 15. Never
function throwError() { throw new Error("Error"); }
console.log("Never function declared");
// throwError();
// 16. Function Type
let add = (a, b) => a + b;
console.log(add(5, 10));
console.log(add(20, 30));
let emp = { id: 1, name: "Rahul" };
console.log(emp);
let car = { brand: "Toyota", year: 2024 };
console.log(car);
