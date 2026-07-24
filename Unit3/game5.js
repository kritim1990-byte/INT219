const msg=document.querySelector("#msg");
const post=document.querySelector("#post");
const input=document.querySelector("#input");

post.addEventListener("click",()=>{
    const text=input.innerText;
    console.log(text);
    // msg.innerText=`${input.innerText}';
    msg=`${input.innerText}';
})