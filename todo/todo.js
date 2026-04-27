let container=document.querySelector("#list-container")

let Add=()=>{
    
    let input=document.querySelector("#Input").value

    

    if(input.trim()===""){
        alert("Please! write something")
    }
    else{

        let li=document.createElement('li')
        li.innerHTML=input
        container.appendChild(li)
        document.querySelector("#Input").value=""


        let dlt=document.createElement('button')
        dlt.innerHTML="Delete"
        li.appendChild(dlt)
        dlt.addEventListener('click', ()=>{

            container.removeChild(li)
        })

        let edit=document.createElement('button')
        edit.innerText='Edit'
        li.appendChild(edit)
       edit.addEventListener('click',()=>{
       let newtext= prompt("Edit your task",li.firstChild.textContent)
       li.firstChild.textContent=newtext
    })

    }

    
}