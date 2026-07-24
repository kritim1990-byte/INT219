let button1=document.querySelector("#mybutton");
button1.addEventListener("click",()=>{
     console.log(" Synchronous Code Start");
     setTimeout(()=>{
      console.log("Macro Task executed");
     },0);
     Promise.resolve().then(()=>{
      console.log(" Microtask executed (Promise)");
     });
     console.log(" Synchronous Code End");

});