let getimage=async()=>{

    let inimage=document.querySelector("#city").value 


    let api = `https://api.unsplash.com/search/photos?query=${inimage}&client_id=0q5innfMV_xI4Hf5lfca51P54DuCJPrV3UZUoyrVHrM
`
let res= await fetch( api , {method:"GET"})

let data = await res.json()
console.log(data)

let result=document.querySelector("#result")
let result1=document.querySelector("#result1")
let result2=document.querySelector("#result2")
let result3=document.querySelector("#result3")
let result4=document.querySelector("#result4")
let result5=document.querySelector("#result5")
let result6=document.querySelector("#result6")
let result7=document.querySelector("#result7")
let result8=document.querySelector("#result8")
let result9=document.querySelector("#result9")
result.src=`${data.results[0].urls.small}`
result1.src=`${data.results[1].urls.small}`
result2.src=`${data.results[2].urls.small}`
result3.src=`${data.results[3].urls.small}`
result4.src=`${data.results[4].urls.small}`
result5.src=`${data.results[5].urls.small}`
result6.src=`${data.results[6].urls.small}`
result7.src=`${data.results[7].urls.small}`
result8.src=`${data.results[8].urls.small}`
result9.src=`${data.results[9].urls.small}`


}