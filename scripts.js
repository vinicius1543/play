const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const cover = document.querySelector(".cover img");
const nextBtn = document.querySelector(".controls button:last-child");
const prevBtn = document.querySelector(".controls button:first-child");

prevBtn.addEventListener("click", () => {

  songIndex--;

  if(songIndex < 0){
    songIndex = songs.length -1;
  }

  loadSong(songs[songIndex]);
  audio.play();

  playBtn.innerHTML = "⏸";
  cover.classList.add("playing");
  playing = true;
});

audio.addEventListener("ended", () => {
  songIndex++;

  if(songIndex >= songs.length){
    songIndex = 0;
  }

  loadSong(songs[songIndex]);
  audio.play();
  playBtn.innerHTML = "⏸";
  playing = true;
});


nextBtn.addEventListener("click", () => {

  songIndex++;

  if(songIndex >= songs.length){
    songIndex = 0;
  }

  loadSong(songs[songIndex]);
  audio.play();

  playBtn.innerHTML = "⏸";
  cover.classList.add("playing");
  playing = true;
});
let playing = false;

// PLAY / PAUSE

playBtn.addEventListener("click", () => {


  if(playing){
    audio.pause();
    playBtn.innerHTML = "▶";
    cover.classList.remove("playing");
    playing = false;
  }else{
    audio.play();
    playBtn.innerHTML = "⏸";  
    cover.classList.add("playing"); // ← ISSO ativa a rotação
    playing = true;
    }

});

const songs = [
  {
    name:"Level One",
    artist: "Boris Brejcha",
    file:"music/Level One_spotdown.org.mp3",
    cover:"img/full_Boris-brejcha-br.jpg"
  },
  {
    name:"Space Diver",
    artist:"Boris Brejcha",
    file:"music/Boris Brejcha - Space Diver (Original Mix) [AfD6eyGVyXw].mp3",
    cover:"img/full_Boris-brejcha-br.jpg"
  },
  {
     name:"Gravity",
    artist:"Boris Brejcha",
    file:"music/Boris Brejcha - Gravity feat. Laura Korinth (Visualizer Video) [Ultra Music] [TAxXRmwA40o].mp3",
    cover:"img/full_Boris-brejcha-br.jpg"
  }
];

let songIndex = 0;

function loadSong(song){
  document.querySelector(".music-info h2").textContent = song.name;
  document.querySelector(".music-info p").textContent = song.artist;
  audio.src = song.file;
  cover.src = song.cover;

}

loadSong(songs[songIndex]);


// ATUALIZAR BARRA 
audio.addEventListener("timeupdate", () => {

  const {duration, currentTime}  = audio;

  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = progressPercent + "%";

  let minutes = Math.floor(currentTime / 60);
  let seconds = Math.floor(currentTime % 60);

  if(seconds < 10) {
    seconds = "0" + seconds;
  }

  currentTimeEl.textContent = minutes + ":" + seconds;

  // duração total
  let durationMinutes = Math.floor(duration / 60);
  let durationSeconds = Math.floor(duration % 60);

  if(durationSeconds < 10){
    durationSeconds = "0" + durationSeconds;
  }

  if(duration){
    durationEl.textContent = durationMinutes + ":" + durationSeconds;
  }

});

// clicar na barra 
progressContainer.addEventListener("click", (e) => {

  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;

});