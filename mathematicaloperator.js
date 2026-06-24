console.log(1+1);
console.log(1+"1");
console.log("1"+"1");
console.log(1-"1");
console.log("1"-"1");
console.log("1"*1);
console.log(1-"hello");
console.log(1+"1"-2);
console.log(-1+"1"*1);
console.log(10/"2");
console.log(10+"10"/"2");
console.log(10+"10"+10);
console.log(10-"10"-10);
console.log(0+"40");
console.log(+"42"+5);

let i = 11;		
i = i++ + ++i;		
console.log(i);


let a=11, b=22, c;		
c = a + b + a++ + b++ + ++a + ++b;
console.log("a="+a);
console.log("b="+b);
console.log("c="+c);
