const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volumeSlider");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const albumArt = document.getElementById("albumArt");
const playerContainer = document.getElementById("playContainer");
const playlistContainer = document.getElementById("playlistContainer");

const songs = [
  {
    title: "Summer Vibes",
    artist: "Lady",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    duration: "3:45",
  },
  {
    title: "Black & White",
    artist: "Jeepers Creepers",
    src: "https://dn790000.ca.archive.org/0/items/78_jeepers-creepers_cliff-jacksons-village-cats-sidney-de-paris-wilbur-de-paris-sidne_gbia0104560b/Jeepers%20Creepers%20-%20Cliff%20Jackson%27s%20Village%20Cats.flac",
    cover:
      "https://dn790000.ca.archive.org/0/items/78_jeepers-creepers_cliff-jacksons-village-cats-sidney-de-paris-wilbur-de-paris-sidne_gbia0104560b/78_jeepers-creepers_cliff-jacksons-village-cats-sidney-de-paris-wilbur-de-paris-sidne_gbia0104560b_itemimage.jpg",
    duration: "4:20",
  },
  {
    title: "Night Drive",
    artist: "Electric Dreams",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
    duration: "3:15",
  },
  {
    title: "Ocean Waves",
    artist: "Nature Sounds",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    duration: "5:30",
  },
  {
    title: "Coffee Shop",
    artist: "Jazz Ensemble",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    duration: "4:10",
  },
];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffled = false;

function loadPlaylist() {
  playlistContainer.innerHTML = "";
  songs.forEach((song, index) => {
    const item = document.createElement("div");
    item.className = "playlist-item";

    if (index === 0) {
      item.classList.add("active");
    }

    item.innerHTML = `
        <img src="${song.cover}" alt="${song.title}">
        <div class="playlist-item-info">
            <div class="playlist-item-title">${song.title}</div>
            <div class="playlist-item-artist">${song.artist}</div>
        </div>
        <div class="playlist-item-duration">${song.duration}</div>
    `;

    item.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });

    playlistContainer.appendChild(item);
  });
}

function loadSong(index) {
  const song = songs[index];
  currentSongIndex = index;
  audio.src = song.src;
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  albumArt.src = song.cover;
  updatePlaylistUI();
}

function updatePlaylistUI() {
  const items = document.querySelectorAll(".playlist-item");

  items.forEach((item, index) => {
    if (index === currentSongIndex) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function playSong() {
  isPlaying = true;
  playerContainer.classList.add("playing");
  playBtn.textContent = "⏸";
  audio.play();
}

function pauseSong() {
  isPlaying = false;
  playerContainer.classList.remove("playing");
  playBtn.textContent = "▶";
  audio.pause();
}

function prevSong() {
  currentSongIndex--;

  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }

  loadSong(currentSongIndex);
  playSong();
}

function nextSong() {
  if (isShuffled) {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === currentSongIndex && songs.length > 1);

    currentSongIndex = randomIndex;
  } else {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
      currentSongIndex = 0;
    }
  }
  loadSong(currentSongIndex);
  playSong();
}

function toggleShuffle() {
  isShuffled = !isShuffled;

  if (isShuffled) {
    shuffleBtn.style.background = "#667eea";
    shuffleBtn.style.color = "white";
  } else {
    shuffleBtn.style.background = "#f0f0f0";
    shuffleBtn.style.color = "#667eea";
  }
}

function updateProgress() {
  const { duration, currentTime } = audio;

  const progressPercent = (currentTime / duration) * 100;
  progressBar.style.width = `${progressPercent}%`;

  currentTimeEl.textContent = formatTime(currentTime);

  if (duration) {
    durationEl.textContent = formatTime(duration);
  }
}

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}

function changeVolume() {
  const volume = this.value / 100;
  audio.volume = volume;
}

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
shuffleBtn.addEventListener("click", toggleShuffle);
progressContainer.addEventListener("click", setProgress);
volumeSlider.addEventListener("input", changeVolume);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong);

loadPlaylist();
loadSong(0);
audio.volume = 0.7;
