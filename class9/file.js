let changeimg=()=>{
    let okk = document.querySelector('#imgg')
    okk.src="/water.avif"
}


// let show=()=>{

//     let Name = document.querySelector('#name').value
//     let Num = document.querySelector('#num').value
//     // input value comes in string

//     console.log(Name,Num)

// }


// let plus=()=>{
//     let num1= document.querySelector('#no1').value
//     let num2= document.querySelector('#no2').value


//     // alert(Number(num1)+Number(num2))

//     let head = document.querySelector('#head')
//     head.innerHTML=Number(num1)+Number(num2)
// }



let change=()=>{
    let clr = document.querySelector('#colour').value 
    
    document.body.style.backgroundColor=clr
    
}

let para=()=>{
    let allc = document.querySelector('#all').value
    let tecst = document.querySelector('#tecst')

    tecst.style.backgroundColor = allc

}


