
// // // class person{
// // //     constructor(name,gender){
// // //      this.name=name;
// // //      this.gender=gender;
// // //     }
// // //     eat(){
// // //         console.log("person eats");
// // //     }
// // //     sleep(){
// // //         console.log("person sleep");
// // //     }
    
// // // }
// // // class engineer extends person{
// // //     constructor(name,gender,branch){
// // //         super(name,gender);
// // //         this.branch=branch;
// // //     }
// // //     work(){
// // //         console.log("build something new");
// // //     }
// // // }

// // // class doctor extends person{
// // //     work(){
// // //         console.log("work hard");
// // //     }
// // //     sleep(){
// // //         console.log("dont sleep");
// // //     }
// // // }

// // // //creating object
// // // let p1=new person();
// // // let e1=new engineer("jack","male","chemical");
// // // console.log(e1);
// // // let d1=new doctor();
// // // d1.sleep();


// // // function getdata(dataid){
// // //     setTimeout(()=>{
// // //         console.log("data",dataid);
// // //     },3000);
// // // }
// // // getdata(1);
// // // getdata(2);
// // // getdata(3);

// // function getpromise(){
// //     return new Promise((resolve,reject)=>{
// //         console.log("I am a promise");
// //         //solve("success");
// //         reject("error occured");
// //     });
// // }
// // let p1= getpromise();
// // p1.then((res)=>{
// // console.log("fullfiled",res);
// // })
// // .catch((err)=>{

// //     console.log("rejected",err);
// // });

function createcounter(){
    
    // This variable is private and remembered by the closure
    let count=0;
    //The returned function has access to `count`
    return function (){
        count++;   // increment the count
        return count;    //return the updated count
    };
}
let counter=createcounter();
console.log(counter());
console.log(counter());
console.dir(counter);




















function createBankAccount() {
  let balance = 0; // private variable

  return {     //returns an object containing multiple methods
    deposit(amount) {
      if (amount > 0) balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount > 0 && amount <= balance) balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

const myAccount = createBankAccount();
console.log(myAccount.deposit(100));    
console.log(myAccount.withdraw(30));    
console.log(myAccount.getBalance());    




function createDiscount(discountRate) {
  let usageCount = 0; // private state per instance

  return function (originalPrice) {
    if (originalPrice <= 0) {
      console.log("Invalid price");
      return 0;
    }

    usageCount++;

    const discountAmount = (discountRate / 100) * originalPrice;
    const finalPrice = originalPrice - discountAmount;

    console.log(`Discount Rate: ${discountRate}%`);
    console.log(`Usage Count: ${usageCount}`);
    console.log(`Discount Amount: ₹${discountAmount}`);
    console.log(`Final Price: ₹${finalPrice}`);

    return finalPrice;
  };
}









