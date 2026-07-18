//functions

// 1. Parameter Types and Return Types
function addfun(a: number, b: number): number {
  return a + b;
}
console.log(addfun(10, 20));


// 2. Default Parameters
function greet(name: string = "Guest"): void {
  console.log("Hello " + name);
}
greet();
greet("Alice");


// 3. Optional Parameters
function introduce(name: string, age?: number): void {
  console.log("Name:", name, "Age:", age);
}
introduce("John");
introduce("David", 25);


// 4. Rest Parameters
function displayMarks(...marks: number[]): void {
  console.log(marks);
}
displayMarks(90, 85, 95, 100);


//Arrow functions

// 1. Traditional Named Function
function square(num: number): number {
  return num * num;
}
console.log(square(5));


// 2. Arrow Function
const cube = (num: number): number => {
  return num * num * num;
};
console.log(cube(3));


// 3. Shorthand Arrow Function
const double = (num: number): number => num * 2;
console.log(double(8));