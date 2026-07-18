//oop


// 1. Class Implementation with Constructor
class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  display(): void {
    console.log(this.name, this.age);
  }
}

const student1 = new Student("Rahul", 20);
student1.display();


// 2. Access Modifiers (public, private, protected)
class Employees {
  public name: string;
  private salary: number;
  protected department: string;

  constructor(name: string, salary: number, department: string) {
    this.name = name;
    this.salary = salary;
    this.department = department;
  }

  showDetails(): void {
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
  readonly collegeName: string = "ABC College";
  static country: string = "India";

  display(): void {
    console.log(this.collegeName);
    console.log(College.country);
  }
}

const c1 = new College();
c1.display();

// c1.collegeName = "XYZ College"; // Error (readonly)
console.log(College.country);