// setTimeout()// 
// used to execute a function once after a specified time delay(in millisecond)

// setInterval(() => {}, interval);()
// used to execute a funtion repeatedly at specific interval

// js is sencronous but some method make it ascenchr
console.log("ordered");

setTimeout(()=>{console.log("deliverd")},2000)

// setInterval(() => {
//     console.log('hellow');
    
// }, 2000);
// console.log("preparing");



let head=document.querySelector('#head')

let num=0
let int
let show=()=>{
    
  int=   setInterval(()=>{
        
    head.innerHTML=num
    num++

    // if(num>10){
    //    clearInterval(int) }
},1000)
}

let stp=()=>{

    clearInterval(int)
}


