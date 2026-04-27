// localStorage.setItem("key","value")
// localStorage.getItem("key")

// remove data
// localStorage.removeItem('key')

// remove all data
// localStorage.clear('key')

// localStorage save data string
// JSON.stringify('key')  makes it in string

// then to get data as in its original form 
// JSON.parse('key')

let setdata=()=>{
    localStorage.setItem('Name',"Nishant Singh Thakur")
    localStorage.setItem('Age',35)

    location.reload()//reload the page
}

let head=document.querySelector('#head')
head.innerHTML=localStorage.getItem('Name')
let logout=()=>{
    localStorage.clear()
    location.reload()
}


// location.href="htmlfile"    //makes it go to another html file through js
// return false     //refresh hoga to it do not go to any page 