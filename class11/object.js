let mydata= {
    name:'nishant',
    age:34,
    city:'bhopal',
    fruites:['apple','banana','mango']
}
mydata.classs='dfssd'      //adding key
mydata.city='indore'         //updating 

delete mydata.age          //deltes key and value
console.log(mydata);
console.log(mydata.fruites[2]);


//destructuringk of object
let {name,city} = mydata       //destructuring of array
console.log(name);              //makes it easier to acces the data of object
city=24           //also rewrite and can think it as a way it is stored in variable
console.log(city)                //makes it simple to access



// let check = document.querySelector('#check')
// if(check==true){
//     document.body.style.backgroundColor="red"
// }


// spread operator (...)
// to merge array or object
let student1 = {
    name:'nishant'
}
let student2 = {
   surname :'thakur'
}

let combined = {
    ...student1,...student2
}
// makes two object into one
console.log(combined);
