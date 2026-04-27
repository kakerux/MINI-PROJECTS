// GET POST PUT DELETE => fetch 

// fetch is a asynchro method so to make it synchronous we use async and await 
// async await

// 
// promice => Pending, Resolve , Reject

let display = document.querySelector("#display")
let fetchData = async() => {

    let api = "http://localhost:3000/hotel"

    let res= await fetch( api , { method:"GET" })

    let data = await res.json()

    console.log(data);

    data.map((e)=>{
    display.innerHTML+=`
    <tr>
    <td>${e.name}</td>
    <td>${e.number}</td>
    <td>${e.adharno}</td>
    <td>${e.city}</td>
    <td>${e.checkin}</td>
    <td>${e.checkout}</td>
    <td>${e.people}</td>
    <td>${e.price}</td>
    <td>${e.price*e.people}</td>
    <td onclick="del('${e.id}')">Cancel</td>
    <td onclick="edt('${e.id}')">Edit</td>
    </tr>`
})
    

}


let del=(id)=>{

    // alert(id)
try{
let api=`http://localhost:3000/hotel/${id}`

    fetch( api , {method:"DELETE"})
}
catch{(err)=>{
    console.log("Server Error");
    
}}
}

// fetchData()



let Book=()=>{

    let Name = document.querySelector("#name").value
    let Number = document.querySelector("#num").value
    let Adhar= document.querySelector("#adharno").value
    let City = document.querySelector("#city").value
    let Checkin = document.querySelector("#checkin").value
    let Checkout = document.querySelector("#checkout").value
    let People = document.querySelector("#people").value

    let api="http://localhost:3000/hotel"

    fetch( api , {
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },

        body:JSON.stringify({
            name:Name,
            number:Number,
            adharno:Adhar,
            city:City,
            checkin:Checkin,
            checkout:Checkout,
            people:People,
            price:500
        })
    })

    location.href="crud.html"
    return false

}



let edt=async()=>{

    let show=document.querySelector("#show")


     let api = "http://localhost:3000/hotel"

    let res= await fetch( api , { method:"GET" })

    let data = await res.json()

    // console.log(data);
    show.innerHTML=`Enter Name:  <input type="text" id="name"> <br><br>
       Enter Number: <input type="text" id="num"> <br><br>
       Enter Aadhar <input type="text" id="adharno"> <br><br>
    
       Select City: <select name="" id="city">
        <option value="Bhopal">Bhopal</option>
        <option value="Indore">Indore</option>
        <option value="Ujjain">Ujjain</option>
        <option value="Pakistan">Pakistan</option>
       </select> <br><br>
       Check-in: <input type="date" id="checkin"> <br><br>
       Check-out: <input type="date" id="checkout"> <br><br>
       Peoples: <input type="text" id="people"> <br><br>

       <input type="submit" value="Book" onclick="return Book()">`
   
}