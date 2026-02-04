const lamp = document.getElementById("lamp");
const onBtn = document.querySelector(".on");
const offBtn = document.querySelector(".off");
onBtn.addEventListener("click", () => {
  lamp.src = "lampayon.jpg";
});
offBtn.addEventListener("click", () => {
  lamp.src = "lampao'ch.jpg";
});