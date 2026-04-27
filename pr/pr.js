// let arr=['apple','banana']

// let show=()=>{

//    arr.push('orange')
//    let head = document.querySelector('#head')
//       let arr1=[arr]

//    head.innerHTML=arr1
// }

// let arr=[1,2,3,4,5]


// let show=()=>{

//     let arr1=[]
//     for(let i= 4;i>=0;i--){

//         arr1.push(arr[i])
//     }
//     head.innerHTML=arr1
    
   
// }
// let arr=[10,34,5,56,333]
// let show=()=>{
//     let arr1=[]
//    let head = document.querySelector('#head')

//     for(let i=0;i<arr.length-1;i++){

        
//         if(arr[i]>arr[i+1]){
//             arr1.push(arr[i])
//         }

//         else{
//         arr1.push(arr[i+1])
//     }
//     }
    
//     head.innerHTML=arr1.join(", ")
// }

// let arr = [1,2,3,4,5,6,7,8]
// let show=()=>{

//     let arr1=[]

//     for(let i=0;i<8;i++){
//        if(arr[i]%2==0) {
//         arr1.push(arr[i])
//        }
//     }

//     let head = document.querySelector('#head')
//     head.innerHTML=arr1

    
// }



// let arr=[1,2,3,4,5,6,7,8,8]
// let show=()=>{

//     let arr1=0
//     for(let i=0;i<9;i++){
//         arr1=arr1+arr[i]
//     }

//     let head=document.querySelector('#head')
//     head.innerHTML=arr1
// }





// let arr=[1,1,2,3,3,4,4,5,5,6,6]
// let show=()=>{
// let arr1=[]
//     for(let i=0;i<arr.length;i++){
//         if(!(arr1.includes(arr[i]))){
//             arr1.push(arr[i])
//         }

//     }
//     let head=document.querySelector('#head')
//     head.innerHTML=arr1
// }





let arr = [1,1,2,3,3,4,4,5,5,6,6];

let show = () => {
    let freq = {};   // frequency counter
    let ans = "";

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        freq[num] = (freq[num] || 0) + 1;

    }
    console.log(freq);
    

    for (let key in freq) {
        ans += `${key} appeared ${freq[key]} times<br>`;
    }

    let head = document.querySelector('#head');
    head.innerHTML = ans;
}
