function showMsg(){
  document.getElementById("msg").style.display="block";
}

for(let i=0;i<40;i++){
  let h=document.createElement("div");
  h.className="heart";
  h.innerHTML="❤";
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=(Math.random()*20+10)+"px";
  h.style.animationDuration=(Math.random()*5+5)+"s";
  document.body.appendChild(h);
}
function playMusic(){
  var music = document.getElementById("bgMusic");
  music.play();
}