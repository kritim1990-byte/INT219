

// const student={
//     fullname:"kriti",
//     marks:92.2,
//     printmarks: ()=>{
//         console.log("marks=",this.marks);   //student.marks
//     }

// };
// console.log(student);

//  let arr=["apple","mango","cherry"];
//  console.log(arr);

let employee={
    calctax(){
        console.log("tax rate is 10%");
    },
};

let employee1={    
    salary:10000,
   
};
let employee2={
    salary:30000,
   
};
let employee3={
    salary:20000,
    calctax(){
        console.log("tax rate is 15.6%");
    }
   
};

//prototype is an referance to an object
// employee1.__proto__=employee;
// console.log(employee1.calctax());

Object.setPrototypeOf(employee1, employee);
Object.setPrototypeOf(employee2,employee);
Object.setPrototypeOf(employee3,employee);


//employee1 inherits from employee
employee1.calctax();   //employee1 can access calctax method from employees



//Object.create() is used to create a new object and set its prototype manually.
// basic syntax:Object.create(prototypeObject)

let user = {
  login() {
    console.log(this.name + " logged in");
  }
};

// Create a new object with user as prototype
let admin = Object.create(user);

admin.name = "Kriti";
admin.role = "Admin";

admin.login();
console.log(admin.role);


// admin
//  ↓
// user
//  ↓
// Object.prototype
//  ↓
// null         known as prototype chain


