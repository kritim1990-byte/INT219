
class car{
    start(){

        console.log("start my car");
    }
    stop(){
        console.log("stop my car");
    }
    carbrand(brand){
        this.brand=brand;
    }
}
//creating object
let car1=new car();
car1.carbrand("hyundai");
let car2=new car();
car2.carbrand("maruti");

// using constructor
class toyotacar{
    // Sets initial values for object attributes
    constructor(brand,mileage){
        console.log("creating new object");
        this.brandname=brand;
        this.mileage=mileage;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }

    // setbrand(brand){
    //     this.brandname=brand;  //this:each individual object
    // }
}

//creating object through classes

let fortuner=new toyotacar("fortuner",13);    //constructor invoked
console.log(fortuner);
//fortuner.setbrand("fortuner");
let lexus=new toyotacar("lexus",12);    //constructor invoked
console.log(lexus);

// object is of type toyota car because object is made from class.



























// Library Management System using setTimeout, Promises, async/await
// Demonstrates asynchronous execution and the JavaScript Event Loop

class Library {
  constructor() {
    this.books = [
      { id: 101, title: "JavaScript Essentials", available: true },
      { id: 102, title: "Data Structures", available: true },
      { id: 103, title: "Web Development", available: true }
    ];
  }

  // Issue a book
  issueBook(bookId) {
    return new Promise((resolve, reject) => {
      console.log("Checking book availability...");

      setTimeout(() => {
        const book = this.books.find(b => b.id === bookId);

        if (book && book.available) {
          book.available = false;
          resolve(`Book Issued: ${book.title}`);
        } else {
          reject("Book is not available.");
        }
      }, 2000);
    });
  }

  // Return a book
  returnBook(bookId) {
    return new Promise((resolve, reject) => {
      console.log("Processing return...");

      setTimeout(() => {
        const book = this.books.find(b => b.id === bookId);

        if (book && !book.available) {
          book.available = true;
          resolve(`Book Returned: ${book.title}`);
        } else {
          reject("Invalid return request.");
        }
      }, 1500);
    });
  }
}

// Async function
async function libraryOperations() {
  const library = new Library();

  console.log("Library transaction started...");

  try {
    const issueResult = await library.issueBook(101);
    console.log(issueResult);

    const returnResult = await library.returnBook(101);
    console.log(returnResult);
  } catch (error) {
    console.log("Error:", error);
  }

  console.log("Library transaction completed.");
}

console.log("Program Started");

libraryOperations();

console.log("Program Continues...");

// Event Loop Demonstration
setTimeout(() => {
  console.log("Reminder: Return books before the due date.");
}, 1000);

Promise.resolve().then(() => {
  console.log("Promise Microtask Executed");
});

console.log("Program End");