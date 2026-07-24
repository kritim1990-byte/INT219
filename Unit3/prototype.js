//constructor function:
// function Person(name, yearOfBirth, occupation) {
//   this.name = name;
//   this.yearOfBirth = yearOfBirth;
//   this.occupation = occupation;

//   this.calculateAge=function() {
//     const currentYear = new Date().getFullYear();
//     return currentYear - this.yearOfBirth;
//   };
// }

// // Creating objects
// const john = new Person("John", 1990, "Teacher");
// const mark = new Person("Mark", 1985, "Designer");
// const mery = new Person("Mery", 1992, "Lawyer");

// console.log(john.calculateAge());
// console.log(mark.calculateAge());



//using prototype
function person(name, yearOfBirth, occupation) {
  this.name = name;
  this.yearOfBirth = yearOfBirth;                   //this → the new object being created (john)
                                                  //Using this.name = name adds a property name to john.
  this.occupation = occupation;
}

// Add method to prototype                                    //john → Person.prototype → Object.prototype
person.prototype.calculateAge = function() {               
  const currentYear = new Date().getFullYear();
  return currentYear - this.yearOfBirth;
};
//Add a city property to prototype
person.prototype.city='London';

// Creating objects
const john = new person("John", 1990, "Teacher");
const mark = new person("Mark", 1985, "Designer");
const mery = new person("Mery", 1992, "Lawyer");

console.log(john.calculateAge());
console.log(mark.name);
console.log(mery.city);

//on console:mark.__proto__===person.prototype












//Protype
let animal = {
  eats: true
};

let dog = {
  barks: true
};

// Set prototype
dog.__proto__ = animal; //dog inherits eats from animal

console.log(dog.eats); 