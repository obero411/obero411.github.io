function updateOra() {
  const tani = new Date();
  document.getElementById("ora").textContent = tani.toLocaleTimeString();
}
setInterval(updateOra, 1000);
updateOra();
