let getwheather=async()=>{

    let city=document.querySelector("#city").value 


    let api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=be6096ba4131c303a1597f0ad9e42c88&units=metric

`
let res= await fetch( api , {method:"GET"})

let data = await res.json()
console.log(data);

let namee=document.querySelector("#name")
let country=document.querySelector("#country")
let feel=document.querySelector("#feel")
let ground=document.querySelector("#ground")
let humi=document.querySelector("#humi")
let press=document.querySelector("#press")
let sea=document.querySelector("#sea")
let temp=document.querySelector("#temp")
let max=document.querySelector("#max")
let min=document.querySelector("#min")
let condi=document.querySelector("#condi")
let icon=document.querySelector("#icon")

// namee.innerHTML=data.name
country.innerHTML = data.name + ", " + data.sys.country;
feel.innerHTML=data.main.feels_like
ground.innerHTML=data.main.grnd_level
humi.innerHTML=data.main.humidity
press.innerHTML=data.main.pressure
sea.innerHTML=data.main.sea_level
temp.innerHTML=data.main.temp
max.innerHTML=data.main.temp_max
min.innerHTML=data.main.temp_min
condi.innerHTML=data.weather[0].description
icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">`;





}

