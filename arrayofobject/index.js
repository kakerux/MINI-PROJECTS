let num=[1,2,3,4,5,6,43]


// let newar=num.map((e)=>{

//   return  e*2

// })
// works as for loop takes each element in "e" performs task& return it


// let newar=num.filter((e)=>{

//     return e%2==0
// })
// console.log(newar);
// filter works on selected elements

// let newnum=newar.map((e)=> e*2)  //even numbers multiply by 2
// console.log(newnum);

// for of , for each , for in

let ar=[
    {
        name:"nishant",
        city:"bhopal",
        fees:333333
    },{
        name:"prince",
        city:"indore",
        fees:343434
    },{
        name:"prashant",
        city:"pipariya",
        fees:44444
    }
]

let show=document.querySelector('#display')

ar.map((e)=>{
     show.innerHTML+=`
     <div style="border: 1px solid black; padding:40px; background-color:white; border-radius:10px; align-items:center; margin:10px;" >
     <h1 class='namee'>${e.name}</h1>
     <h2>${e.city}</h2>
     <h3>${e.fees}</h3>
     </div>
     `
})





let tab=document.querySelector('#tab')

ar.map((e)=>{
    tab.innerHTML+=`
    <tr style="background-color:grey;">
    <td>${e.name}</td>
    <td>${e.city}</td>
    <td>${e.fees}</td>
    </tr>
    `
})




