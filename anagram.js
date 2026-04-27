let ana=()=>{
let input=document.querySelector("#input-box").value.trim().toLowerCase().replace(/\s+/g, "")
let input1=document.querySelector("#input-box1").value.trim().toLowerCase().replace(/\s+/g, "")
let answer=document.querySelector("#answer")

// alert(input)
if(input.length!==input1.length){
answer.innerHTML='Not a Anagram ❌'
return false
}


let sorted1 = input.split('').sort().join('');
let sorted2 = input1.split('').sort().join('');

    if (sorted1 === sorted2) {
        answer.innerHTML = 'It is an Anagram ✅';
    } else {
        answer.innerHTML = 'Not an Anagram ❌';
    }
}