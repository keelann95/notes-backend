const timerFunc = (): void => {
  console.log("1. this timer runs after 1 second");

  const timerId = setTimeout(() => {
    console.log("2. this timer runs after 2 seconds", timerId);
  }, 2000);
  console.log("3. this runs immediately, node doesn't wait", timerId);
};


const interval = () :void =>{

    let count = 0
   const intervalId =  setInterval((): void=>{
        count++
        console.log(`4. this timer runs after an interval of 1 second, count is ${count}`);
        if(count === 5){
        clearInterval(intervalId)
        console.log('this interval clears after 5 seconds');
        
}
    }, 1000)

    
}

const runTimer = (): void => {
//   timerFunc();
  interval()
};
 
runTimer()