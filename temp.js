let change=()=>{
    let amount=document.querySelector('#amount').value 
    let from = document.querySelector("#from-temprature").value 
    let to = document.querySelector("#to-temprature").value
    let result=document.querySelector("#result")
    let latest=0

    if(from==='C'){
        latest=amount
    }
    else if(from==='F'){
        latest=(amount - 32) * 5/9
    }
    else if(from==='K'&&amount<0){
        alert(`Kelvin can't go negative`)
    }
    else if(from==='K'){
        latest= amount-273.15
    }

let answer=0
    if(to==='C'){
        answer=latest
    }
    else if(to==='F'){
        answer=(latest * 9/5) + 32
    }
    else if(to==='K'){
        answer= latest + 273.15
    }

    result.innerHTML=`${answer}°${to}`

}