const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateLoading = async () => {
  let loadingProgress = 0;
  const interval = setInterval(() => {
    loadingProgress += 10;
    console.log(`Loading ${loadingProgress}%`);
    if (loadingProgress >= 100) {
      clearInterval(interval);
      console.log("Loading complete");
    }
  }, 1000);
  await delay(10000);
};
