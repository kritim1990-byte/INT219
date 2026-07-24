// Parent Constructor Function
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// Method using prototype
Person.prototype.display = function () {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
};

// Child Constructor Function
function Student(name, age, course) {

    // Call Parent Constructor
    Person.call(this, name, age);
//call() is a JavaScript method used to call a function and set the value of this.
    this.course = course;
} //The Student constructor creates student objects. It uses Person.call() to inherit name and age 
// from the Person constructor, then adds its own property course.”

// Prototype-based Inheritance
Student.prototype = Object.create(Person.prototype);


// Child Method
Student.prototype.showCourse = function () {
    console.log(`Course: ${this.course}`);
};

// creating objects
const student1 = new Student("Kriti", 24, "Computer Science");


student1.display();
student1.showCourse();























//LET CONST SPREAD
// ES6 Features in Student Management System

// let and const
let studentName = "Kriti";
const college = "LPU";

console.log("Student Name:", studentName);
console.log("College:", college);


// Spread Operator
const semester1Marks = [80, 85];
const semester2Marks = [90, 95];

const allMarks = [...semester1Marks, ...semester2Marks];

console.log("All Marks:", allMarks);


// Object Destructuring
const student = {
    age: 24,
    course: "Computer Science"
};

const { age, course } = student;

console.log("Age:", age);
console.log("Course:", course);


