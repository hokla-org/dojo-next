const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const DEFAULT_LOADING_TIME_MS = 3000;

export const simulateLoading = async (
  dataType: string,
  delayMs: number = DEFAULT_LOADING_TIME_MS
) => {
  let loadingProgress = 0;
  const interval = setInterval(() => {
    loadingProgress += 10;
    console.log(`Loading ${dataType} ${loadingProgress}%`);
    if (loadingProgress >= 100) {
      clearInterval(interval);
      console.log(`Loading ${dataType} complete`);
    }
  }, delayMs / 10);
  await delay(delayMs);
};
