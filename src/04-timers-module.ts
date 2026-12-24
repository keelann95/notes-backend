const timerFunc = (): void => {
  console.log("1. this timer runs after 1 second");

  setTimeout(() => {
    console.log("2. this timer runs after 2 seconds");
  }, 2000);
  console.log("3. this runs immediately, node doesn't wait");
};

const runTimer = (): void => {
  timerFunc();
};
 runTimer()