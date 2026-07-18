"use strict";
//oop
// 1. Class Implementation with Constructor
class Student {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    display() {
        console.log(this.name, this.age);
    }
}
const student1 = new Student("Rahul", 20);
student1.display();
// 2. Access Modifiers (public, private, protected)
class Employees {
    name;
    salary;
    department;
    constructor(name, salary, department) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    showDetails() {
        console.log(this.name, this.salary, this.department);
    }
}
const empl = new Employees("Alice", 50000, "IT");
console.log(empl.name);
// console.log(emp.salary);      // Error (private)
// console.log(emp.department);  // Error (protected)
empl.showDetails();
// 3. Readonly and Static Properties
class College {
    collegeName = "ABC College";
    static country = "India";
    display() {
        console.log(this.collegeName);
        console.log(College.country);
    }
}
const c1 = new College();
c1.display();
// c1.collegeName = "XYZ College"; // Error (readonly)
console.log(College.country);
