function str(){
  
    // let okk = "this is string"
    // alert(okk.length)  //defines the length of the string  14
    // console.log(okk.slice(2,8));

    // let okk2 = "from cybrom"
    // let okk3 = 'from mp nagar'
    // console.log(okk.concat(okk2,okk3)) // adds 2 or more string into one

    // substring is same as slice 

    // let st = '    this is string'
    // console.log(st.length);          // trim removes the extra space present in start and end
    // console.log(st.trim().length)

    let th = "this is this is not a string"
   console.log( th.replace('this','notin')); // it do not replace all the words present in the string but replace the word which is in first indexing
//    TO MAKE IT REPLACE ALL
    console.log( th.replace(/this/g,'notin'))  //this is case sensitive so it will only replace the exact word
    // TO MAKE IT CASE INSENSITIVE
    console.log( th.replace(/this/gi,'notin'))  //adds an i after g to make it case insensitive



   console.log( th.replaceAll('this','notin')) // it is case sensitive but replace all the words and not by only indexing

   let anstr = 'this change is the main function Change'
   console.log(anstr.replaceAll('Change','another'));
   console.log(anstr.replace(/change/gi,'another'));
   console.log(anstr.toUpperCase());
   console.log(anstr.toLowerCase());
   console.log(anstr.charAt(4));


//    split to make string to array
let sent = 'I am learning string in javascript'
console.log(sent.split(" "));  //split when space appears
console.log(sent.split(""));  //split in characters
console.log(sent.split("a"));  //split when 'a' appears but a doesnt show in the array
//split-it helps to converts string to array 


}
// str()

// array  to string - join()
// number to string - toString()