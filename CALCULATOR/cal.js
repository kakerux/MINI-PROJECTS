let store =""
let cal=(val)=>{

    let show = document.querySelector('#display')

    store=store+val
    show.innerHTML=store
 
 
}

let res=()=>{

    let show = document.querySelector('#display')
try{
    store = eval(store).toString()
    show.innerHTML=store
}
catch(err){
    show.innerHTML=err.message
    store=""
}
}

let ac=()=>{
     let show = document.querySelector('#display')
     store=""
     show.innerHTML=""


}


let del=()=>{

    let show = document.querySelector('#display')

    store=store.slice(0,-1)
    show.innerHTML=store
}