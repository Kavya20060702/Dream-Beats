const pads = document.querySelectorAll(".pad");

const soundMap = {
  Q: "assets/sounds/kick.wav",
  W: "assets/sounds/snare.wav",
  E: "assets/sounds/hihat.wav",

  A: "assets/sounds/clap.wav",
  S: "assets/sounds/tom.wav",
  D: "assets/sounds/boom.wav",

  Z: "assets/sounds/ride.wav",
  X: "assets/sounds/openhat.wav",
  C: "assets/sounds/tink.wav"
};

function playSound(key) {

  if (!soundMap[key]) return;

  const audio = new Audio(soundMap[key]);

  audio.currentTime = 0;
  audio.play();

  const pad = document.querySelector(
    `.pad[data-key="${key}"]`
  );

  if (pad) {
    pad.classList.add("active");

    setTimeout(() => {
      pad.classList.remove("active");
    }, 150);
  }
}

document.addEventListener("keydown", (e) => {
  playSound(e.key.toUpperCase());
});

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    playSound(pad.dataset.key);
  });
});
function createNote(){

    const symbols = ["♪","♫","♬","♩"];

    const note = document.createElement("div");

    note.classList.add("floating-note");

    note.innerHTML =
        symbols[Math.floor(Math.random()*symbols.length)];

    note.style.left =
        Math.random()*100 + "vw";

    note.style.fontSize =
        (Math.random()*20 + 20) + "px";

    document.body.appendChild(note);

    setTimeout(()=>{
        note.remove();
    },8000);
}

setInterval(createNote,1500);