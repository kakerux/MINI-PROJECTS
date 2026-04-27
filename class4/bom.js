// alert('this is not a website')
// confirm('this is not a thing')  its answer comes in true and false
// if ok than true , if  cancel than false
// you can use it in if else

    function fun(){

        // window.alert()    its a windows method
        // alert('its a alert message')
      //  let a=3
       // let b=4
      //  alert(a+b)     //can also perform operations

        // let age = confirm('are you over 18')
        // if(age==true){
        //     alert('you are')
        // }
        // else if(age==false){
        //     alert('your not')
        // }


        // let name = prompt('your name')
        // alert(name)

        // the output in prompt gives out as string 

        let del = confirm('do you want to delete it')
        if(del==true){                       
            alert('item deleted')
        }
        else if(del==false){
            alert('canceled')
        }

        // if(del) this is also consider true



       


    }

    fun()