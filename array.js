let num=[10,20,30,40];
console.log(num);
console.log(num[0]);
console.log(num[1]);
console.log(num[2]);
console.log(num[3]);
console.log(num[4]);
console.log(num.length);

num[4]=50;
console.log(num);
num[7]=80;
console.log(num);
console.log(num[6]);


let empData=['Tushar',"sachin",true,12.33,9,null];
console.log(empData);
console.log(typeof empData);

const p=[10,20,30];

p[10]=35;

console.log(p);

let nm= Array.of(10,20,30);
console.log(nm);

let stg=Array.from('Tushar');
console.log(stg);

let pr=Array.from(123);
console.log(pr);// from method will work in string

console.log('------------');

let qr=Array.from('23567');
console.log(qr);