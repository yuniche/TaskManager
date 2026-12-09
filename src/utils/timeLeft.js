export function timeLeft(deadline) {
  const now = new Date();
  const difference = deadline - now;
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  let end = "left";
  if (days < 0) end = "ago";
  if (days === 0) {
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    if (hours === 0) {
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      return `${Math.abs(minutes)} minute${minutes === 1 ? "" : "s"} ${end}`;
    }
    return `${Math.abs(hours)} hour${hours === 1 ? "" : "s"} ${end}`;
  }
  return `${Math.abs(days)} day${days === 1 ? "" : "s"} ${end}`;
}
