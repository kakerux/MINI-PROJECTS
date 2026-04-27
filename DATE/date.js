// let neww=g
// let show=document.querySelector('#show')
// console.log(neww);

let neww= new Date        //includes time date month day
console.log(neww.getDate());
console.log(neww.getMonth()+1);
console.log(neww.getDay()+1);
console.log(neww.getMinutes());
console.log(neww.getSeconds());
console.log(neww.getFullYear());

// show.innerHTML=neww

let dayss=['sunday','monday','tuesday','wednesday','thursday','friday','saturday']
console.log(dayss[neww.getDay()]);
let mon=['january','february','march','april','may','june','july','august','september','october','november','december']

let head1=document.querySelector('#head1')
let head2=document.querySelector('#head2')
let head3=document.querySelector('#head3')
let head4=document.querySelector('#head4')
head3.innerHTML=dayss[neww.getDay()]
head2.innerHTML=mon[neww.getMonth()]
head4.innerHTML=neww.getFullYear()
head1.innerHTML=neww.getDate()



