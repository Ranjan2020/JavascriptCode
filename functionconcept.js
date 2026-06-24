function getTrainerName(){
    console.log('get Trainer name');
    let trainerName='Naveen';
    return trainerName;
}
let name=getTrainerName();
console.log(name);
console.log(getTrainerName());

console.log('---------------');

/**
 * 
 * @param {Number} a 
 * @param {Number} b 
 * @returns 
 */

function add(a,b){
    console.log("adding  two numbers");
    let c=a+b;
    return c;
}

 let res =add(10,20);
 console.log(res);


 console.log("--------------");

 function getStudentMarks(studentName){
    console.log("getting student name:"+studentName);

    if(studentName==='Ravi'){
        return 90;
    }
   else if(studentName==='Tushar'){
        return 80;
    }
    else if(studentName==='Nihar'){
        return 70;
    }
    else if(studentName==='Tushar'){
        return 60;
    }
    else{
        console.log(`${studentName} is not found`);
        return -1;
    }


 };

 let name1= getStudentMarks('Tushar1');
 console.log(name1);

 function getTotalBilling(productPrice, tax, lateFee, gst) {
    console.log('calculating the final billing.....');
    return productPrice + tax + lateFee;

};



 let amt = getTotalBilling(1000, 10, 20, 5);
console.log(amt);

console.log(typeof getTotalBilling);
console.log(getTotalBilling.name);
console.log(getTotalBilling.length);