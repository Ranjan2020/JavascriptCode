let i=0;
while(i<=10){
    console.log(i);
    i++;
    //i=i+2;

}


let j=1;
while(j<=50){
    //break;
    console.log(j);
    if(j%5==0){
        console.log("Hello");
        break;
    }
   j++;
    //break;
}

//1---10 print
for(let x=1;x<=10;x++){
    console.log(x);
}
//10---1 print
for(let y=10;y>=1;y--){
    console.log(y);
}

for(;true;){
    console.log("Welcome to odisha");
    break;
}
 
let k=0;
do{
    console.log(k);
    //k++;
    
}
while(k>=1);
 //k++;


 if([]){
    console.log("Hi");
 }
 else{
    console.log("Hello");
 }

 let num=9;

 let bill= num>=10? 100:200;
 console.log(bill);