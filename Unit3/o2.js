// class person{
//     constructor(name,gender){
//         this.name=name;
//         this.gender=gender;
//         this.species="Homo sapiens";
//     }
//     eat(){
//         console.log("person eat");
//     }
//     sleep(){
//         console.log("person sleep");
//     }
// }

// class engineer extends person{
//     constructor(name,gender,branch){
//         super(name,gender);
//         this.branch=branch;
// }
// work(){
//     console.log("solve problems,build something!");
// }
// }

// class doctor extends person{
//     work(){
//         console.log("work hard!");
//     }
//     sleep(){
//         console.log("don't sleep");  //method overriding
//     }
// }

// //creating objects

// let p1=new person("john","male");
// let e1=new engineer("kriti","female","CSE");
// let d1 =new doctor();
// d1.sleep();
    











// console.log("hello");
// console.log("jack");
// console.log("hell all");

//Asynchronous
// console.log("one");
// console.log("two");
// function hello(){
//     console.log("hello");
    
// }
// setTimeout(hello,5000);
// console.log("three");
// console.log("four");


let promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Hello");
  }, 2000);
});

promise.then((data) => {
  console.log("Received:", data);
});


// async function run() {
//   let data = await promise;
//   console.log("Received:", data);
// }

// run();
