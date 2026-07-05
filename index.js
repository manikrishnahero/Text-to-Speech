const text = document.querySelector("#textvalue");
const speakcontent = document.querySelector("#speak");
const stopcontent = document.querySelector("#stop");

speakcontent.addEventListener("click", () => {
  const speechcontent = new SpeechSynthesisUtterance(text.value);

  speakcontent.lang = "ta-IN";

  speechSynthesis.speak(speechcontent);
});

stopcontent.addEventListener("click", () => {
  speechSynthesis.cancel();
});
