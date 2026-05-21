// Countdown

function updateCountdown(){

  const now = new Date();

  const midnight = new Date();

  midnight.setHours(24,0,0,0);

  const diff = midnight - now;

  const hours = Math.floor(diff / (1000 * 60 * 60));

  const minutes = Math.floor(
    (diff % (1000 * 60 * 60)) / (1000 * 60)
  );

  const seconds = Math.floor(
    (diff % (1000 * 60)) / 1000
  );

  document.getElementById("hours").innerText =
    String(hours).padStart(2,"0");

  document.getElementById("minutes").innerText =
    String(minutes).padStart(2,"0");

  document.getElementById("seconds").innerText =
    String(seconds).padStart(2,"0");

  // Midnight reached

  if(true){

    document.getElementById("countdown-screen")
      .style.display = "none";

    document.getElementById("main-content")
      .classList.remove("hidden");

  }

}

setInterval(updateCountdown,1000);

updateCountdown();


// Typing Effect

new Typed('#typed', {

  strings:[
    'Every moment with you feels magical ❤️',
    'You are my favorite person 💖',
    'Forever starts with you ✨'
  ],

  typeSpeed:50,
  backSpeed:30,
  loop:true

});


// Open Gift

document.getElementById("openGift")
.addEventListener("click",()=>{

  document.getElementById("giftSection")
    .classList.remove("hidden");

  confetti({
    particleCount:200,
    spread:100,
    origin:{ y:0.6 }
  });

});


// Final Popup

document.getElementById("finalBtn")
.addEventListener("click",()=>{

  document.getElementById("popup")
    .classList.remove("hidden");

  confetti({
    particleCount:300,
    spread:120,
    origin:{ y:0.6 }
  });

});


// Close Popup

document.getElementById("closePopup")
.addEventListener("click",()=>{

  document.getElementById("popup")
    .classList.add("hidden");

});