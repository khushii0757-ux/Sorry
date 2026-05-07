let steps = document.querySelectorAll(".step");
let i = 0;
let progress = document.querySelector(".progress");

// show step
function showStep(index){
  steps.forEach(s => s.classList.remove("active"));
  steps[index].classList.add("active");

  // reset typing animation
  let typing = steps[index].querySelector(".typing");
  if(typing){
    typing.style.animation = "none";
    void typing.offsetWidth;
    typing.style.animation = "typing 2s steps(30,end) forwards";
  }

  // reset progress bar
  progress.style.transition = "none";
  progress.style.width = "0%";
  void progress.offsetWidth;
  progress.style.transition = "width 3.5s linear";
  progress.style.width = "100%";
}

// auto slide
setInterval(()=>{
  i = (i + 1) % steps.length;
  showStep(i);
},3500);

// music
function playMusic(){
  document.getElementById("bgMusic").play();
  document.querySelector(".musicBtn").style.display = "none";
}

// hearts
setInterval(()=>{
  const h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "❤";

  h.style.left = Math.random()*100 + "vw";
  h.style.fontSize = (10 + Math.random()*20) + "px";

  document.body.appendChild(h);

  setTimeout(()=>h.remove(),6000);
},500);

// swipe support (mobile feel)
let startX = 0;

document.addEventListener("touchstart", e=>{
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e=>{
  let endX = e.changedTouches[0].clientX;

  if(startX - endX > 50){
    i = (i + 1) % steps.length;
    showStep(i);
  }

  if(endX - startX > 50){
    i = (i - 1 + steps.length) % steps.length;
    showStep(i);
  }
});

// initialize
showStep(0);