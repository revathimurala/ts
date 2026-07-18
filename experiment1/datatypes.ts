// datatypes
// 1. Number
let age: number = 21;
let price: number = 99.99;
console.log(age, price);

// 2. String
let fname: string = "John";
let city: string = "Hyderabad";
console.log(fname, city);

// 3. Boolean
let isStudent: boolean = true;
let isLoggedIn: boolean = false;
console.log(isStudent, isLoggedIn);

// 4. Any
let data: any = "Hello";
data = 100;
console.log(data);

// 5. Unknown
let value: unknown = "TypeScript";
console.log(value);
if (typeof value === "string") console.log(value.toUpperCase());

// 6. Array
let numbers: number[] = [10, 20, 30];
numbers.push(40);
console.log(numbers);

// 7. Tuple
let student: [number, string] = [101, "Alice"];
student[0] = 102;
console.log(student);

// 8. Enum
enum Color { Red, Green, Blue }
let color: Color = Color.Green;
console.log(color);

// 9. Object
let person: { name: string; age: number } = { name: "David", age: 25 };
person.age = 26;
console.log(person);

// 10. Union
let id: number | string = 101;
id = "EMP101";
console.log(id);

// 11. Literal
let direction: "left" | "right" = "left";
direction = "right";
console.log(direction);

// 12. Void
function greet(): void { console.log("Hello"); }
greet();
console.log("Void function executed");

// 13. Null
let emptyValue: null = null;
console.log(emptyValue);
console.log(typeof emptyValue);

// 14. Undefined
let notAssigned: undefined = undefined;
console.log(notAssigned);
console.log(typeof notAssigned);

// 15. Never
function throwError(): never { throw new Error("Error"); }
console.log("Never function declared");
// throwError();

// 16. Function Type
let add: (a: number, b: number) => number = (a, b) => a + b;
console.log(add(5, 10));
console.log(add(20, 30));

// 17. Type Alias
type Employee = { id: number; name: string };
let emp: Employee = { id: 1, name: "Rahul" };
console.log(emp);
