let con = async()=>{


let api = "https://v6.exchangerate-api.com/v6/39a69baf8405817f45d1936a/latest/USD"

let res= await fetch( api , { method:"GET" })

let data = await res.json()

console.log(data)

let amount=document.querySelector("#amount").value

let from=document.querySelector("#from-currency").value
let to=document.querySelector("#to-currency").value

//  let rate=  amount/ data.conversion_rates[from]

let convertedamount=amount*(data.conversion_rates[to] / data.conversion_rates[from])
    
// console.log(data.conversion_rates['JPY']);

 let result=document.querySelector("#result")
 result.innerHTML=convertedamount
}





