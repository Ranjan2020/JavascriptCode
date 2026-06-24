let str='Tushhar';
console.log(str.length);
console.log(str.indexOf('s'));
console.log(str.indexOf('T'));
console.log(str.indexOf('H'));
console.log(str.indexOf('h'));
console.log(str.lastIndexOf('h'));
console.log(str.includes('shh'));
console.log(str.includes('hhe'));
console.log(str.includes('hh'));
console.log('..............');
console.log(str.startsWith('T'));
console.log(str.startsWith('B'));
console.log((str.endsWith('ar')));

let str1='Hello';
//console.log(str1.slice(0,2));
//console.log(str1.slice(-2));
//console.log(str1.slice(-1));
//console.log(str1.slice(-5));
console.log(str1.substring(2));
console.log(str1.substring(1,2));

console.log("===============");

let str2="Sachin Tendulkar";

console.log(str2.charAt(2));
console.log(str2.charAt(7));

console.log("A" .charCodeAt());
console.log("Z" .charCodeAt());
console.log("a" .charCodeAt());
console.log("z" .charCodeAt());
console.log("0" .charCodeAt());

console.log("  Hello  ".trim());
console.log(" hello  ".trimEnd());
console.log(" Hello  " .trimStart());

console.log("Hello".concat(""," Selenium"," Automation"));
