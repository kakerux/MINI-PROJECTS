function show(){
let num = Number(prompt('enter a number'))

    
    if(num<0){
        alert(-num)
    }
    else{
        alert(num)
    }
}



function ques2(){
    let result =""
   let box= confirm('Do you want to see the numbers from 1 to 10?')
   if(box){
     for(let i=1;i<=10;i++){
        result+=i
     }
     alert(result)
   }
   else{
    alert('"You canceled the action"')
   }
}


function ques3(){
    let result=0
    let tno= Number(prompt('enter your number'))
    for(let i=1;i<=10;i++){
        result=tno*i
        console.log(result)
    }
    
}

function ques4(){
    let text = 'JavaScript is fun, but javaScript can be challenging.'
    let result = text.replace(/javascript/gi,'Programming')
    console.log(result);
    
}




function ques5(){
    let word = prompt('Enter any sentence')
    document.writeln(word.toUpperCase())
}