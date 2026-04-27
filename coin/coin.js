let head=document.querySelector('#head')
let tail=document.querySelector('#tail')
let rndm
let tails=0
let heads=0
let total=0
let spin=()=>{
    let neww=Math.random()*2
    rndm=Math.floor(neww+1)

    

    let result=document.querySelector("#result")
    const animate = (img)=>{
    img.classList.add('coin-animation')
    img.addEventListener('animationend',()=>{
        img.classList.remove('coin-animation')
    },{once:true})
 }

  total++
    if(rndm==1){
        heads++
        head.style.display="block"
        tail.style.display="none"
        animate(head)
        
       
        result.innerHTML=`Out of ${total} Flips you got ${heads} Heads and ${tails} Tails`
    }
    else if(rndm==2){
        tails++
        head.style.display="none"
        tail.style.display="block"
        animate(tail)
        
        
        result.innerHTML=`Out of ${total} Flips you got ${heads} Heads and ${tails} Tails`

    }
}