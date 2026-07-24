// object.create is used to set a new object and set its protype manually


let user={
    login(){
        console.log(this.name+"logged in");
    }
};

// create a new object with user as a prototype

let admin=Object.create(user);
admin.name="kriti";
admin.role="admin";
admin.login();
console.log(admin.role);


//constructor function

// function person(name,yearofbirth,occupation){
//     this.name=name;
//     this.yearofbirth=yearofbirth;
//     this.occupation=occupation;
    
// }

// person.prototype.calculateage=function(){
//     let currentyear=new Date().getFullYear();
//         return currentyear - this.yearofbirth;

// }
// person.prototype.city='London'

// //creating objects

// let jack=new person("jack",2001,"engineer");
// let john=new person("john",1990,"Doctor");
// let marry=new person("merry",2005,"Dentist");
// console.log(john.calculateage());
// console.log(marry.city);



class person{
    constructor(name,gender){
        this.name=name;
        this.gender=gender;
        this.species="homo sapiens";
    }
    eat(){
        console.log("person eat");
    }
    sleep()
    {
        console.log("person sleep")
    }
}
//creating child class
class engineer extends person{
    constructor(name,gender,branch){
         super(name,gender);
        this.branch=branch;
    }
    work(){
        console.log("solve problems,build something");
    }
}
class doctor extends person{
    work(){
        console.log("work day-night");
    }
    sleep(){
        console.log("dont sleep");
    }
}


//creating objects
let p1=new person();
let e1=new engineer("john","male","chemical");
e1.sleep();
e1.work();

let d1=new doctor();
d1.work();
d1.sleep();




