let okk=()=>{
    let htag = document.querySelector('#htag')

    htag.innerHTML= "This is <b>Batch</b> p62"
}

let counts = 0
function show(){
    let count = document.querySelector('#count')
    count.style.color= 'red'

    // count.textContent= parseInt(count.textContent)+1

    count.innerHTML = counts++
}

let minus=()=>{
    let count = document.querySelector('#count')
    count.style.color='blue'
    
    if(counts<=0){
        return
     }

    count.innerHTML = counts--

    
}

