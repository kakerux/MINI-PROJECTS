



let head=document.querySelector('#head')
setInterval(()=>{
    let data=new Date
    head.textContent=data.toLocaleTimeString()
},1000)


let sec=0
let min=0
let hrs=0
let int
let head1=document.querySelector("#head1")
head1.innerHTML+=`<h1>${hrs<10 ? '0' : ''}${hrs}:${min<10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}</h1>`

let start=()=>{
 int=   setInterval(()=>{
        head1.innerHTML=`<h1>${hrs<10 ? '0' : ''}${hrs}:${min<10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}</h1>`
        sec++
        if(sec>100){
            min++
            sec=0
        }
        else if(min>=60){
            hrs++
            min=0
        }
    },10)
}

let stop=()=>{
    clearInterval(int)
}

let reset=()=>{
    clearInterval(int)
    sec=0
    min=0
    hrs=0
    head1.innerHTML=`<h1>00:00:00</h1>`
}