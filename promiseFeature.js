let a= new Promise((resolve,reject) =>{
    
    setTimeout(() => {
        resolve('display logo page ')
        
    }, 2000);
});

let b= new Promise((resolve,reject) =>{
    
    setTimeout(() => {
        resolve(' login successfully ')
        
    }, 3000);
});

let c= new Promise((resolve,reject) =>{
    
    setTimeout(() => {
        resolve('load footer of the page')
        
    }, 4000);
});


Promise.all([a,b,c])
.then((result)=> console.log(result))
.catch((error)=>console.log(error));



const promise1 = Promise.resolve(10);

const promise2 = new Promise((resolve,reject) => {
  setTimeout(() => reject(20), 1000);
});

const promise3 = Promise.resolve(30);

Promise.all([promise1, promise2, promise3])
  .then((results) => {
    console.log(results);
  })
  .catch((error) => {
    console.log(error);
  });


  console.log("---------------");

  let first_promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Resolved First after 4 seconds");
    }, 4000);
});

let second_promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Rejected Second after 2 seconds");
    }, 2000);
});

let third_promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Resolved Third after 3 seconds");
    }, 3000);
});

let result = Promise.race([first_promise, second_promise, third_promise]);

result
    .then((res) => console.log(res))
    .catch((err) => console.log(err));