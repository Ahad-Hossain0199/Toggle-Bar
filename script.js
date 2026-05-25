const toggleBtn = document.getElementById("toggleBtn");
const scary = document.getElementById("scary");
const sound = document.getElementById("screamSound");
const text = document.getElementById("text");

toggleBtn.addEventListener("change", () => {

  if(toggleBtn.checked){
    scary.style.display = "block";
  
    text.innerText = "ON 😈";
  }
  else{
    scary.style.display = "none";
    sound.pause();
    text.innerText = "OFF";
  }

});