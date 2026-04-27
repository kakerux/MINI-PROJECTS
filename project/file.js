let storedata=()=>{
    let Name=document.querySelector('#name').value
    let Email=document.querySelector('#email').value
    let Password=document.querySelector('#pass').value

    if(Name==""){
        document.querySelector('#nameError').textContent = "Please enter your name"
        document.querySelector('#name').focus()
        return false
    }



    else if(Email==""){
        document.querySelector('#emailError').textContent = "Please enter your email"
        document.querySelector('#email').focus()
        return false
    }

    else if(!(Email.includes("@"))){

        document.querySelector('#emailError').textContent = "Please enter '@'"
        document.querySelector('#email').focus()
        return false
        
    }

    
    else if(!(Email.includes("@gmail.com"||"@yahoo.com"))){

        document.querySelector('#emailError').textContent = "please enter correct email id '@gmail.com or @yahoo.com'"
        document.querySelector('#email').focus()
        return false
        
    }


    else if(Password==""){
        document.querySelector('#passError').textContent = "Please enter your password"
        document.querySelector('#pass').focus()
        return false
    }
    else if(Password.length>8||Password.length<8){
        document.querySelector('#passError').textContent = "Password must be 8 characters long"
        document.querySelector('#pass').focus()
        return false
    }
    else if(!Password.match(/[1-9]/)){
        document.querySelector('#passError').textContent = "Must include at least one digit"
        document.querySelector('#pass').focus()
        return false 
    }
    else if(!Password.match(/[A-Z]/)){
        document.querySelector('#passError').textContent = "Must include a capital letter"
        document.querySelector('#pass').focus()
        return false 
    }
    else if(!Password.match(/[!@#$%^&*]/)){
        document.querySelector('#passError').textContent = "Must include a special character (!@#$%^&*)"
        document.querySelector('#pass').focus()
        return false 
    }
    
    let userdata = {
        name:Name,
        email:Email,
        password:Password,
      
    }
    
    localStorage.setItem('signdata',JSON.stringify(userdata))

    location.href="login.html";
    return false
}



let logindata=()=>{
   let storeddata = JSON.parse(localStorage.getItem('signdata'))
   let logedindata = {
    email:document.querySelector('#loginemail').value,
    password:document.querySelector('#loginpass').value

    

   }
   if(storeddata.email!=logedindata.email){
         alert('USER NOT FOUND PLEASE ENTER CORRECT EMAIL')
         document.querySelector('#loginemail').focus()
         return false
    }
    else if(storeddata.password!=logedindata.password){
        alert('USER NOT FOUND PLEASE ENTER CORRECT PASSWORD')
        document.querySelector('#loginpass').focus()
        return false
    }
}



