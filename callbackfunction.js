let sayHi=function () {
    console.log("Hii");
    
};

 let sayHello=function(callback){
   callback();
 };
 sayHello(sayHi);


 /*  program flow

 Program Start
     │
     ▼
sayHi function created
     │
     ▼
sayHello function created
     │
     ▼
sayHello(sayHi) called
     │
     ▼
callback = sayHi
     │
     ▼
callback()
     │
     ▼
sayHi()
     │
     ▼
console.log("Hii")
     │
     ▼
OUTPUT → Hii  */



let add= (a,b)=> a+b;
let sub=(a,b)=>a-b;
let mul=(a,b)=>a*b;
let div=(a,b)=> a/b;

function calculator(a,b,callback) {
   return callback(a,b);
    
};

 let r1= calculator(10,20,add);
 console.log(r1);


 function machinestart(mycallBack) {
    setTimeout(() => {
        console.log("Hi");
        //mycallBack();
        
    }, 3000);
    mycallBack();
    
 }
 function print(){
    console.log("bye");
 }
 machinestart(print);


 let x = [ 1, [2, [3, [4, [5, 6] ] ] ] ] [1]; //[[2, [3, [4, [5, 6]]]]
let yz = [10];

console.log(x + yz);//"2,3,4,5,6" + "10"


 let num=[1,2,3,4,5];
 num.forEach(e=>console.log(e));
