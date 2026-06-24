//start the machine-5sec
//grind the beans-3 sec
//boil the  water- 4sec
// brew the cofee- 3sec
//pour into cup- 2 sec


function startMachne(callback) {

    setTimeout(() => {
        console.log("Machine started");
         callback()
        
    }, 5000);
   
    
};

function grindBeans(callback) {

    setTimeout(() => {
        console.log("grinding the  coffee beans");
          callback()
    }, 3000);
  
    
};

function boilWater(callback) {

    setTimeout(() => {
        console.log("boilling the water ");
         callback()
    }, 4000);
   
    
};

function brewCoffee(callback) {

    setTimeout(() => {
        console.log("brewing coffee ");
        callback()
    }, 3000);
    
    
};
function pourCoffee(callback) {

    setTimeout(() => {
        console.log("pour coffee into the cup");
        callback()
    }, 2000);
    
    
};

//calling the function

startMachne(()=>{
    grindBeans(()=>{
        boilWater(()=>{
            brewCoffee(()=>{
                pourCoffee(()=>{
                    console.log("coffee is ready");
                })
            })
        })
    })

})



