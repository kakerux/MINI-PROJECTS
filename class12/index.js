let fru = ['mango','apple','banana','papaya']
let show=()=>{

    
    fru.pop()
    let newfr=[fru]
    
    let para = document.querySelector('#para')
    para.innerHTML=newfr

}

let num = [2,4,6,8,10]
let upd=()=>{

    let paraa = document.querySelector('#paraa')
    for(let i=0;i<num.length;i++){

      num[i]=  num[i]+5
    }
    paraa.innerHTML=num
    
}

// let newarr=num.map((e)=>{
//     e+5
// })
// show.innerHTML=newarr