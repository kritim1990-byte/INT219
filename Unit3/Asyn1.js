
//AsynchronousProgramming
// console.log("one");
// console.log("two");

// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,2000);
// console.log("three");
// console.log("four");


// // callback
// function getdata(dataid){
//     setTimeout(()=>{
//         console.log("data",dataid);

//     },2000);
// }
// getdata(1);     //All callbacks execute This is parallel execution not sequential
//                   //start all → wait → all execute together
// getdata(2);
// getdata(3);

//If you WANT sequential output (1 → 2 → 3 with delay)
//wait → data1 → wait → data2 → wait → data3

//callback hell   (Sequential but messy)
//fetching data one after another with delay
// function getData(dataId, next) {                    //next is a cllback function  
//     setTimeout(() => {

//         console.log("data", dataId);
//         if (next) next();        // Call next only if it exists
//     }, 5000);
// }
// //if (next) checks whether a callback function was passed as the second argument.
// //Corrected nested callbacks
// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4, () => {
//                 getData(5);        // No need for callback on the last one
//             });
//         });
//   });
// });           //A timer of 5sec starts
                                // after delay of 5sec data 1 then after 5sec data 2
                                      //then after 5 sec data 3 will get print....
    
// solving this using Promise
//Step 1: Convert function into Promise
// function getdata(dataid){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if (dataid===3)
//             { reject("error failed to fetch data"+dataid);}
//             else{console.log("data",dataid);
//                 resolve();

//             }
//         },5000);

//     });
// }
       
// getdata(1)
// .then(() => getdata(2))
// .then(() => getdata(3).catch(err => {
//     console.log(err);   // handle error here
// }))
// .then(() => getdata(4))  
// .then(() => getdata(5))
// .catch((error) => {
//     console.log("Final error:", error);
// });


//First, getdata(1) runs → waits 5 seconds → resolves
//Then .then(() => getdata(2)) runs after getdata(1) resolves
//(2) returns a Promise → allows further chaining
    

//Catch error early → return something → chain continues


//Async/Await Version

function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(dataid===4){
                reject("error failed to fetch data"+dataid);
            }
            else{ console.log("data",dataid);
                resolve();
            }
        },5000);

    });
}

async function fetchdata()
    {  
        //try each one individually and catch errors so it continuous
     await getdata(1).catch(err => console.log(err));
    await getdata(2).catch(err => console.log(err));
    await getdata(3).catch(err => console.log(err));
    await getdata(4).catch(err => console.log(err));
    await getdata(5).catch(err => console.log(err));   
    console.log("All data fetched successfully");
}
//call the function to start
fetchdata();
    

//Each await getData(id).catch(...) handles its own error.

    
