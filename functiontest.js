// function search(){
//    console.log("hello search1");
// }

// function search(){
//     console.log("hello search2");
// }

// search();


const person1 = { name: "John" };
const person2 = { name: "Paul" };
const person3 = { name: "Ringo" };

// Function to return a greeting
function greet(greeting) {
  return greeting + " " + this.name;
}

let message = greet.call(person3, "Hello");
console.log(message);

//Factorial number using recursion
function factorial(n){
  if(n===0 || n===1){
    return 1;
  }  
  else{
      return n*factorial(n-1);
    }
  }
  let n=3;
  let res=factorial(n);
  console.log("The factorila of given number is:"+res);

