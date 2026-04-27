function splt(){
    //    let texts = "this- is - cybrom-in"
    //    console.log(texts.split("-"));

    let reverse=""
    let name = 'nishant'
// console.log(name.split("").reverse().join(""))


    for(let i=name.length-1;i>=0;i--){
        reverse+=name[i]    //'+'adds the each character to reversed , using only '=' the reverse will get equal to the new character each time and donot store it
    }
    console.log(reverse);
    
       
}



splt()