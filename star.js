let st1=document.querySelector("#st1")
let st2=document.querySelector("#st2")
let st3=document.querySelector("#st3")
let st4=document.querySelector("#st4")
let st5=document.querySelector("#st5")
let result=document.querySelector("#result")
let star1=()=>{
    st1.style.color="yellow"
    st2.style.color="black"
    st3.style.color="black"
    st4.style.color="black"
    st5.style.color="black"
    document.querySelector("#final").addEventListener('click',()=>{
    result.innerHTML='Very Bad 😢'

    })
}
let star2=()=>{
    st1.style.color="yellow"
    st2.style.color="yellow"
    st3.style.color="black"
    st4.style.color="black"
    st5.style.color="black"
    document.querySelector("#final").addEventListener('click',()=>{
    result.innerHTML='Bad 😕'

    })

}
let star3=()=>{
    st1.style.color="yellow"
    st2.style.color="yellow"
    st3.style.color="yellow"
    st4.style.color="black"
    st5.style.color="black"
    document.querySelector("#final").addEventListener('click',()=>{
    result.innerHTML='Good 😊'
    })

}
let star4=()=>{
    st1.style.color="yellow"
    st2.style.color="yellow"
    st3.style.color="yellow"
    st4.style.color="yellow"
    st5.style.color="black"
    document.querySelector("#final").addEventListener('click',()=>{
    result.innerHTML='Very Good 😄'
    })
    

}
let star5=()=>{
    st1.style.color="yellow"
    st2.style.color="yellow"
    st3.style.color="yellow"
    st4.style.color="yellow"
    st5.style.color="yellow"
    document.querySelector("#final").addEventListener('click',()=>{
    result.innerHTML='Awesome! 🤩🔥'
    })

}

