// Base class Person
export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method to show role (will be overridden)
  getRole() {
    return "Person";
  }

  // Method to show details
  getDetails() {
    return `${this.name}, Age: ${this.age}`;
  }
}
// Student subclass
export class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  // Method overriding
  getRole() {
    return "Student";
  }

  // Overridden method
  getDetails() {
    return `${this.name}, Age: ${this.age}, Course: ${this.course}`;
  }
}
// Teacher subclass
export class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Subject: ${this.subject}`;
  }
}
