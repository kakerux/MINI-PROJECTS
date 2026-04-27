let create=()=>{

    let passbox=document.querySelector("#pass-contain")
    let length = 12
    let alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    // console.log(alpha[0]);
    let small="abcdefghijklmnopqrstuvwxyz"
    let num="1234567890"
    let symbols="!@#$%^&*-"
    let all = alpha + small + num + symbols

    // console.log(all[56]);
    // console.log(alpha.length);
    
    // console.log("alright")

    let password=""

    password+=alpha[Math.floor(Math.random()*alpha.length)]
    password+=small[Math.floor(Math.random()*small.length)]
    password+=num[Math.floor(Math.random()*num.length)]
    password+=symbols[Math.floor(Math.random()*symbols.length)]

    while (password.length < length) {
    password += all[Math.floor(Math.random() * all.length)];
}
    
    
    passbox.value = password

}