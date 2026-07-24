// function getdata(dataid){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if (dataid===3)
//             { reject("error failed to fetch data" + dataid);}
//             else{console.log("data",dataid);
//                 resolve();

//             }
//         },5000);

//     });

// }
// //Promise chain       
// getdata(1)
// .then(()=>{return getdata(2);})
// .then(()=>{return getdata(3);})
// .then(()=>{return getdata(4);})    //Skips remaining .then()
// .then(()=>{return getdata(5);})
// .catch((error)=>{console.log(error);})
























// //Asyn Await
// function getdata(dataid){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             if(dataid === 4){
//                 reject("error failed to fetch data " + dataid);
//             } else {
//                 console.log("data", dataid);
//                 resolve();
//             }
//         }, 1000);
//     });
// }
// async function fetchdata() {
//     try {
//         await getdata(1);
//         await getdata(2);
//         await getdata(3);
//         await getdata(4); // ❌ will throw error here
//         await getdata(5); // ⛔ skipped automatically
//     } catch (err) {
//         console.log(err);
//     }

//     console.log("Process finished");
// }
// // call the function
// fetchdata();






















// //practise Question 1:
// //Using Nested Callback
// // function fetchweather() {
// //     setTimeout(() => {
// //         console.log("Weather data fetched 🌦️");
        
// //         setTimeout(() => {
// //             console.log("Weather data processed 📊");
            
// //             setTimeout(() => {
// //                 console.log("Weather report displayed 📺");
// //             }, 2000);

// //         }, 2000);

// //     }, 2000);
// // }

// // fetchweather();

// // //using Promise 

function fetchweather(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Weather data fetched");
            resolve();

        },5000);

    });
}
function processweather() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Weather data processed 📊");
            resolve();
        }, 2000);
    });
}

function displayweather() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Weather report displayed 📺");
            resolve();
        }, 2000);
    });
}

// Promise chaining
fetchweather()
.then(() => processweather())
.then(() => displayweather())
.catch((error) => console.log(error));


// // //Using Async/Await
// // async function weatherApp() {
// //     try {
// //         await fetchweather();
// //         await processweather();
// //         await displayweather();
// //     } catch (error) {
// //         console.log(error);
// //     }
// // }

// // weatherApp();










// //practice question2

function searchDriver(callback) {
    setTimeout(() => {
        console.log("Searching for driver...");
        callback("Driver found");
    }, 2000);
}

function confirmRide(message, callback) {
    setTimeout(() => {
        console.log( message);
        callback("Ride confirmed");
    }, 2000);
}

function completeTrip(message) {
    setTimeout(() => {
        console.log(message);
        console.log("Trip completed");
    }, 2000);
}

// Execution (Callback Hell )
searchDriver((msg1) => {
    confirmRide(msg1, (msg2) => {
        completeTrip(msg2);
    });
});




//Using Promises


function searchDriver() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("🔍 Searching for driver...");
            resolve("Driver found");
        }, 2000);
    });
}

function confirmRide(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
            resolve("Ride confirmed");
        }, 2000);
    });
}

function completeTrip(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
            resolve("Trip completed ");
        }, 2000);
    });
}

// Execution (Promise chaining)
searchDriver()
    .then(confirmRide)
    .then(completeTrip)
    .then((finalMsg) => console.log(finalMsg));






    // Using async/await 


    function searchDriver() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Searching for driver...");
            resolve("Driver found");
        }, 2000);
    });
}

function confirmRide(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log( message);
            resolve("Ride confirmed");
        }, 2000);
    });
}

function completeTrip(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log( message);
            resolve("Trip completed");
        }, 2000);
    });
}

// Async function
async function bookRide() {
    let driver = await searchDriver();
    let ride = await confirmRide(driver);
    let trip = await completeTrip(ride);

    console.log(trip);
}

bookRide();