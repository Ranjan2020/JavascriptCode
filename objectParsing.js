let customer={
    name:'Tushar',
    age:35,
    city:'Bhubaneswar',
    isActive:true,

    address:{
        flat:101,
        zip:751005,
        lat:20.27,
        lon:85.84
    },
    device:['Inpute','Mouse','Keyboard'],
};
// Json object to Json String
let customerJSON=JSON.stringify(customer,null,2);
console.log(customerJSON);

//Json String to Json Object

let customerObj=JSON.parse(customerJSON);
console.log(customerObj);