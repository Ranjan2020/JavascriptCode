let browser="chrome";

switch (browser.trim().toLowerCase()) {
    case 'chrome':
    console.log("launch chrome");   
       break;
        case 'safari':
    console.log("launch safari");   
        break;
        case 'edge':
    console.log("launch edge");   
        break;
        case 'firfox':
    console.log("launch opera");   
        break;

    default:
        console.log("invalid browser");
        break;
}
console.log("Enter Url");


let payementOption='UpI';
switch (payementOption.trim().toLowerCase()) {
    case 'upi':
    console.log("processing UPI payment");
     break;

     
    case 'credit card':
    console.log("processing CC payment");
     break;

     
    case 'cash':
    console.log("processing CASH payment");
     break;

    
    case 'paypal':
    console.log("processing PAYPAL payment");
     break;

    default:
        console.log("invalid payment option");
        break;
}

console.log("Thank You!!");

