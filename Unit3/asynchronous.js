//using promise chain
function getdata(dataid){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            if (dataid === 3){
                console.log("error failed to fetch data", dataid);
            } else {
                console.log("data", dataid);
            }
            resolve(); // always resolve so chain continues
        }, 1000);
    });
}
getdata(1)
.then(() => getdata(2))
.then(() => getdata(3))
.then(() => getdata(4))
.then(() => getdata(5))
.then(() => console.log("All tasks completed"));


//Asyn Await

// function getdata(dataid){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(dataid===4){
//                 reject("error failed to fetch data"+dataid);
//             }
//             else{ console.log("data",dataid);
//                 resolve();
//             }
//         },5000);

//     });
// }

// async function fetchdata()
//     {  
//         //try each one individually and catch errors so it continuous
//      await getdata(1).catch(err => console.log(err));
//     await getdata(2).catch(err => console.log(err));
//     await getdata(3).catch(err => console.log(err));
//     await getdata(4).catch(err => console.log(err));
//     await getdata(5).catch(err => console.log(err));   
//     console.log("All data fetched successfully");
// }
// //call the function to start
// fetchdata();





















// asyn await















