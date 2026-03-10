export function useStoreStatus() {
  const currentHour = new Date().getHours();

  return {
    isOpen: currentHour >= 17 && currentHour < 23,
  };
}
