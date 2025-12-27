const video = document.getElementById("videoPlayer");
const volume = document.getElementById("volume");

function playVideo() {
  video.play();
}

function pauseVideo() {
  video.pause();
}

volume.addEventListener("input", () => {
  video.volume = volume.value;
});