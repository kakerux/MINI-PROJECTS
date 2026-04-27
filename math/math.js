// console.log(Math.PI);
// console.log(Math.floor(4.4353));
// console.log(Math.random());



// 4 digit otp
let ran=Math.random()*9000
console.log(Math.floor(ran+1000));



// random dice
// let dice=Math.random()*6
// let rndmd=(Math.floor(dice+1));


let rndmd
let img1=document.querySelector('#img1')
let img2=document.querySelector('#img2')
let img3=document.querySelector('#img3')
let img4=document.querySelector('#img4')
let img5=document.querySelector('#img5')
let img6=document.querySelector('#img6')

// dice 2
let img7=document.querySelector("#img7")
let img8=document.querySelector("#img8")
let img9=document.querySelector("#img9")
let img10=document.querySelector("#img10")
let img11=document.querySelector("#img11")
let img12=document.querySelector("#img12")

let roll=()=>{
    let dice=Math.random()*6
 rndmd=(Math.floor(dice+1));

 const animate = (img)=>{
    img.classList.add('roll-animation')
    img.addEventListener('animationend',()=>{
        img.classList.remove('roll-animation')
    },{once:true})
 }
 if(rndmd==1){
    img1.style.display="block"
    img2.style.display="none"
    img3.style.display="none"
    img4.style.display="none"
    img5.style.display="none"
    img6.style.display="none"
    animate(img1)

    // 
    
}

else if(rndmd==2){
    img1.style.display="none"
    img2.style.display="block"
    img3.style.display="none"
    img4.style.display="none"
    img5.style.display="none"
    img6.style.display="none"
    animate(img2)

}
else if(rndmd==3){
    img1.style.display="none"
    img2.style.display="none"
    img3.style.display="block"
    img4.style.display="none"
    img5.style.display="none"
    img6.style.display="none"
    animate(img3)

  

}
else if(rndmd==4){
    img1.style.display="none"
    img2.style.display="none"
    img3.style.display="none"
    img4.style.display="block"
    img5.style.display="none"
    img6.style.display="none"
    animate(img4)

   

}
else if(rndmd==5){
    img1.style.display="none"
    img2.style.display="none"
    img3.style.display="none"
    img4.style.display="none"
    img5.style.display="block"
    img6.style.display="none"
    animate(img5)

  

}
else if(rndmd==6){
    img1.style.display="none"
    img2.style.display="none"
    img3.style.display="none"
    img4.style.display="none"
    img5.style.display="none"
    img6.style.display="block"
    animate(img6)

    

}
}


let random1
let rock=()=>{
let dice=Math.random()*6
 random1=(Math.floor(dice+1));

 const animate = (img)=>{
    img.classList.add('roll-animation')
    img.addEventListener('animationend',()=>{
        img.classList.remove('roll-animation')
    },{once:true})
 }

 if(random1==1){
    img7.style.display="block"
    img8.style.display="none"
    img9.style.display="none"
    img10.style.display="none"
    img11.style.display="none"
    img12.style.display="none"

    animate(img7)
 }

 else if(random1==2){

    
    img7.style.display="none"
    img8.style.display="block"
    img9.style.display="none"
    img10.style.display="none"
    img11.style.display="none"
    img12.style.display="none"

    animate(img8)
 }

 else if(random1==3){

    img7.style.display="none"
    img8.style.display="none"
    img9.style.display="block"
    img10.style.display="none"
    img11.style.display="none"
    img12.style.display="none"

    animate(img9)
 }

 else if(random1==4){

    img7.style.display="none"
    img8.style.display="none"
    img9.style.display="none"
    img10.style.display="block"
    img11.style.display="none"
    img12.style.display="none"

    animate(img10)
 }

 else if(random1==5){

    img7.style.display="none"
    img8.style.display="none"
    img9.style.display="none"
    img10.style.display="none"
    img11.style.display="block"
    img12.style.display="none"

    animate(img11)
 }

 else if(random1==6){

    img7.style.display="none"
    img8.style.display="none"
    img9.style.display="none"
    img10.style.display="none"
    img11.style.display="none"
    img12.style.display="block"

    animate(img12)
 }
}










