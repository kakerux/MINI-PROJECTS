let formvalid=()=>{


    let Name=document.querySelector("#name").value.trim()
    let Num=document.querySelector("#num").value.trim()
    let Email=document.querySelector("#email").value.trim()
    let Pass=document.querySelector("#pass").value.trim()
    let Cpass=document.querySelector("#cpass").value.trim()


    let Ername = document.querySelector("#ername")
    let Ernum = document.querySelector("#ernum")
    let Eremail = document.querySelector("#eremail")
    let Erpass = document.querySelector("#erpass")
    let Ercpass = document.querySelector("#ercpass")


    if(Name==""){

        Ername.innerHTML="Please enter name"
        Ername.style.color="red"

        return false
    }

    else if(Num==""){
          Ernum.innerHTML="Please enter number"
          Ernum.style.color="red"
          return false
    }

    else if(Num.length!=10){
        Ernum.innerHTML="Pleawe enter valid number"
        Ernum.style.color="red"
        return false
    }
    else if(isNaN(Num)){
        Ernum.innerHTML="Pleawe enter numbers"
        Ernum.style.color="red"
        return false
    }
    else if(Email==""){
          Eremail.innerHTML="Please enter email"
          Eremail.style.color="red"
          return false
    }

    else if(!(Email.includes("@")&&Email.includes(".com"))){
        Eremail.innerHTML="please include @ and .com"
        Eremail.style.color="red"
        return false
    }
    
    else if(Pass==""){
        Erpass.innerHTML="enter password"
        Erpass.style.color="red"
        return false
    }
    else if(!(Pass.match(/[!@$%^&*]/)&&
           Pass.match(/[A-Z]/) &&
           Pass.match(/[a-z]/) &&
           Pass.match(/[1-9]/))){ //true if either of them found


            Erpass.innerHTML="enter strong password"
            Erpass.style.color="red"
            return false
   }
    else if(Cpass==""){
        Ercpass.innerHTML="enter password"
        Ercpass.style.color="red"
        return false
    }
    else if(Pass!=Cpass){
         document.querySelector("#cpass").value =""
         document.querySelector("#cpass").focus()
          Ercpass.innerHTML="pass should match"
          Ercpass.style.color="red"
          return false
    }
    


   
    




}

let show=()=>{
  let eye = document.querySelector("#pass")
  if(eye.type=="password"){
    eye.type="text"
  }

  else if(eye.type=="text"){
    eye.type="password"
  }
}