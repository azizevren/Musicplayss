const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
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
const bgBlur = document.getElementById("bgBlur");
const playlistContainer = document.getElementById("playlistContainer");

const playlistToggleBtn = document.getElementById("playlistToggleBtn");
const playlistModal = document.getElementById("playlistModal");
const closePlaylistBtn = document.getElementById("closePlaylistBtn");

const likeBtn = document.getElementById("likeBtn");
const likeIcon = document.getElementById("likeIcon");
const saveBtn = document.getElementById("saveBtn");
const saveIcon = document.getElementById("saveIcon");
const commentBtn = document.getElementById("commentBtn");
const downloadBtn = document.getElementById("downloadBtn");
const downloadTrigger = document.getElementById("downloadTrigger");

const commentModalBackdrop = document.getElementById("commentModalBackdrop");
const cancelCommentBtn = document.getElementById("cancelCommentBtn");
const submitCommentBtn = document.getElementById("submitCommentBtn");
const commentInput = document.getElementById("commentInput");

// Picsum ile asla bozulmayan görseller kullanıyoruz:
const songs = [
  {
    title: "Jeepers Creepers",
    artist: "Louis Armstrong",
    src: "https://ia800304.us.archive.org/34/items/78_jeepers-creepers_louis-armstrong-and-his-orchestra-johnny-mercer-harry-warren-armst_gbia0001550b/Jeepers%20Creepers%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro1/500/500",
    duration: "2:40",
  },
  {
    title: "Ain't Misbehavin",
    artist: "Fats Waller (Louis Armstrong)",
    src: "https://ia600304.us.archive.org/34/items/78_ain-t-misbehavin_louis-armstrong-and-his-orchestra-fats-waller_gbia0001550a/Ain_t%20Misbehavin_%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro2/500/500",
    duration: "3:16",
  },
  {
    title: "Tiger Rag",
    artist: "D.J. LaRocca",
    src: "https://ia800302.us.archive.org/32/items/78_tiger-rag_louis-armstrong-and-his-orchestra-d-j-larocca_gbia0000850b/Tiger%20Rag%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro3/500/500",
    duration: "3:14",
  },
  {
    title: "St. Louis Blues",
    artist: "Bessie Smith",
    src: "https://ia802905.us.archive.org/9/items/78_st.-louis-blues_bessie-smith-w.-c.-handy_gbia0003056b/St.%20Louis%20Blues%20-%20Bessie%20Smith.mp3",
    cover: "https://picsum.photos/seed/retro4/500/500",
    duration: "3:11",
  },
  {
    title: "Sweet Georgia Brown",
    artist: "Django Reinhardt",
    src: "https://ia802904.us.archive.org/31/items/78_sweet-georgia-brown_django-reinhardt-stephane-grappelly-bernie-casey-pinkard_gbia0006742a/Sweet%20Georgia%20Brown%20-%20Django%20Reinhardt.mp3",
    cover: "https://picsum.photos/seed/retro5/500/500",
    duration: "3:02",
  },
  {
    title: "Sing, Sing, Sing",
    artist: "Benny Goodman",
    src: "https://ia800300.us.archive.org/31/items/78_sing-sing-sing-with-a-swing_benny-goodman-and-his-orchestra-louis-prima_gbia0002123a/Sing%2C%20Sing%2C%20Sing%20%28With%20A%20Swing%29%20-%20Benny%20Goodman%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro6/500/500",
    duration: "4:00",
  },
  {
    title: "It Don't Mean A Thing",
    artist: "Duke Ellington",
    src: "https://ia800300.us.archive.org/31/items/78_it-dont-mean-a-thing-if-it-aint-got-that-swing_duke-ellington-and-his-famous-orch_gbia0002825a/It%20Don%27t%20Mean%20A%20Thing%20%28If%20It%20Ain%27t%20Got%20That%20Swing%29%20-%20Duke%20Ellington%20and%20His%20Famous%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro7/500/500",
    duration: "3:07",
  },
  {
    title: "Dream A Little Dream",
    artist: "Ella Fitzgerald",
    src: "https://ia802902.us.archive.org/28/items/78_dream-a-little-dream-of-me_ella-fitzgerald-louis-armstrong-sy-oliver-and-his-orche_gbia0003732b/Dream%20A%20Little%20Dream%20Of%20Me%20-%20Ella%20Fitzgerald.mp3",
    cover: "https://picsum.photos/seed/retro8/500/500",
    duration: "3:05",
  },
  {
    title: "When The Saints Go...",
    artist: "Armstrong Orchestra",
    src: "https://ia800302.us.archive.org/21/items/78_when-the-saints-go-marching-in_louis-armstrong-and-his-orchestra-traditional_gbia0000850a/When%20The%20Saints%20Go%20Marching%20In%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro9/500/500",
    duration: "2:45",
  },
  {
    title: "Take The A Train",
    artist: "Duke Ellington",
    src: "https://ia800300.us.archive.org/31/items/78_take-the-a-train_duke-ellington-and-his-famous-orchestra-billy-strayhorn_gbia0002825b/Take%20The%20%22A%22%20Train%20-%20Duke%20Ellington%20and%20His%20Famous%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro10/500/500",
    duration: "2:55",
  },
  {
    title: "Minnie The Moocher",
    artist: "Cab Calloway",
    src: "https://ia800300.us.archive.org/31/items/78_it-dont-mean-a-thing-if-it-aint-got-that-swing_duke-ellington-and-his-famous-orch_gbia0002825a/It%20Don%27t%20Mean%20A%20Thing%20%28If%20It%20Ain%27t%20Got%20That%20Swing%29%20-%20Duke%20Ellington%20and%20His%20Famous%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro11/500/500",
    duration: "3:07",
  },
  {
    title: "Night Train",
    artist: "Buddy Morrow",
    src: "https://ia802905.us.archive.org/9/items/78_st.-louis-blues_bessie-smith-w.-c.-handy_gbia0003056b/St.%20Louis%20Blues%20-%20Bessie%20Smith.mp3",
    cover: "https://picsum.photos/seed/retro12/500/500",
    duration: "3:11",
  },
  {
    title: "Black Beauty",
    artist: "Duke Ellington",
    src: "https://ia600304.us.archive.org/34/items/78_ain-t-misbehavin_louis-armstrong-and-his-orchestra-fats-waller_gbia0001550a/Ain_t%20Misbehavin_%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro13/500/500",
    duration: "3:16",
  },
  {
    title: "Stompin' At The Savoy",
    artist: "Benny Goodman",
    src: "https://ia800300.us.archive.org/31/items/78_sing-sing-sing-with-a-swing_benny-goodman-and-his-orchestra-louis-prima_gbia0002123a/Sing%2C%20Sing%2C%20Sing%20%28With%20A%20Swing%29%20-%20Benny%20Goodman%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro14/500/500",
    duration: "4:00",
  },
  {
    title: "Hello Dolly",
    artist: "Louis Armstrong",
    src: "https://ia800304.us.archive.org/34/items/78_jeepers-creepers_louis-armstrong-and-his-orchestra-johnny-mercer-harry-warren-armst_gbia0001550b/Jeepers%20Creepers%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro15/500/500",
    duration: "2:40",
  },
  {
    title: "All Or Nothing",
    artist: "Billie Holiday",
    src: "https://ia802902.us.archive.org/28/items/78_dream-a-little-dream-of-me_ella-fitzgerald-louis-armstrong-sy-oliver-and-his-orche_gbia0003732b/Dream%20A%20Little%20Dream%20Of%20Me%20-%20Ella%20Fitzgerald.mp3",
    cover: "https://picsum.photos/seed/retro16/500/500",
    duration: "3:05",
  },
  {
    title: "Mack The Knife",
    artist: "Bobby Darin",
    src: "https://ia800302.us.archive.org/21/items/78_when-the-saints-go-marching-in_louis-armstrong-and-his-orchestra-traditional_gbia0000850a/When%20The%20Saints%20Go%20Marching%20In%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro17/500/500",
    duration: "2:45",
  },
  {
    title: "La Vie En Rose",
    artist: "Louis Armstrong",
    src: "https://ia800302.us.archive.org/32/items/78_tiger-rag_louis-armstrong-and-his-orchestra-d-j-larocca_gbia0000850b/Tiger%20Rag%20-%20Louis%20Armstrong%20and%20his%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro18/500/500",
    duration: "3:14",
  },
  {
    title: "Caldonia",
    artist: "Louis Jordan",
    src: "https://ia802905.us.archive.org/9/items/78_st.-louis-blues_bessie-smith-w.-c.-handy_gbia0003056b/St.%20Louis%20Blues%20-%20Bessie%20Smith.mp3",
    cover: "https://picsum.photos/seed/retro19/500/500",
    duration: "3:11",
  },
  {
    title: "Autumn Leaves",
    artist: "Miles Davis",
    src: "https://ia800300.us.archive.org/31/items/78_take-the-a-train_duke-ellington-and-his-famous-orchestra-billy-strayhorn_gbia0002825b/Take%20The%20%22A%22%20Train%20-%20Duke%20Ellington%20and%20His%20Famous%20Orchestra.mp3",
    cover: "https://picsum.photos/seed/retro20/500/500",
    duration: "2:55",
  }
];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffled = false;

function loadPlaylist() {
  playlistContainer.innerHTML = "";
  songs.forEach((song, index) => {
    const item = document.createElement("div");
    item.className = "playlist-item";

    if (index === currentSongIndex) {
      item.classList.add("active");
    }

    item.innerHTML = `
        <img src="${song.cover}" alt="${song.title}">
        <div class="playlist-item-info">
            <div class="playlist-item-title">${song.title}</div>
            <div class="playlist-item-artist">${song.artist}</div>
        </div>
        <div class="playlist-item-visualizer ${index === currentSongIndex && isPlaying ? 'playing' : ''}">
            <div class="bar"></div><div class="bar"></div><div class="bar"></div>
        </div>
        <div class="playlist-item-duration">${song.duration}</div>
    `;

    item.addEventListener("click", () => {
      loadSong(index);
      playSong();
      playlistModal.classList.remove("open");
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
  bgBlur.style.backgroundImage = `url(${song.cover})`;
  
  albumArt.classList.remove("spinning");
  
  likeBtn.classList.remove("liked");
  likeIcon.classList.replace("fas", "far");
  
  saveBtn.classList.remove("saved");
  saveIcon.classList.replace("fas", "far");

  updatePlaylistUI();
}

function updatePlaylistUI() {
  const items = document.querySelectorAll(".playlist-item");
  items.forEach((item, index) => {
    const visualizer = item.querySelector('.playlist-item-visualizer');
    if (index === currentSongIndex) {
      item.classList.add("active");
      if(isPlaying) visualizer.classList.add("playing");
      else visualizer.classList.remove("playing");
    } else {
      item.classList.remove("active");
      visualizer.classList.remove("playing");
    }
  });
}

function playSong() {
  isPlaying = true;
  albumArt.classList.add("spinning");
  playIcon.classList.remove("fa-play");
  playIcon.classList.add("fa-pause");
  audio.play();
  updatePlaylistUI();
}

function pauseSong() {
  isPlaying = false;
  albumArt.classList.remove("spinning");
  playIcon.classList.remove("fa-pause");
  playIcon.classList.add("fa-play");
  audio.pause();
  updatePlaylistUI();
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
    shuffleBtn.classList.add("active");
  } else {
    shuffleBtn.classList.remove("active");
  }
}

function updateProgress() {
  const { duration, currentTime } = audio;
  if(isNaN(duration)) return;
  
  const progressPercent = (currentTime / duration) * 100;
  progressBar.style.width = `${progressPercent}%`;
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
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
  if(!isNaN(duration)) {
      audio.currentTime = (clickX / width) * duration;
  }
}

function changeVolume() {
  const volume = this.value / 100;
  audio.volume = volume;
}

playBtn.addEventListener("click", () => {
  if (isPlaying) pauseSong();
  else playSong();
});

prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
shuffleBtn.addEventListener("click", toggleShuffle);
progressContainer.addEventListener("click", setProgress);
volumeSlider.addEventListener("input", changeVolume);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong);

likeBtn.addEventListener("click", () => {
  likeBtn.classList.toggle("liked");
  if (likeBtn.classList.contains("liked")) {
      likeIcon.classList.replace("far", "fas");
  } else {
      likeIcon.classList.replace("fas", "far");
  }
});

saveBtn.addEventListener("click", () => {
  saveBtn.classList.toggle("saved");
  if (saveBtn.classList.contains("saved")) {
      saveIcon.classList.replace("far", "fas");
  } else {
      saveIcon.classList.replace("fas", "far");
  }
});

commentBtn.addEventListener("click", () => {
    commentInput.value = "";
    commentModalBackdrop.classList.add("show");
});

cancelCommentBtn.addEventListener("click", () => {
    commentModalBackdrop.classList.remove("show");
});

submitCommentBtn.addEventListener("click", () => {
    if(commentInput.value.trim() !== "") {
        commentModalBackdrop.classList.remove("show");
        alert("✉️ Ihr Kommentar wurde erfolgreich übermittelt!: " + commentInput.value);
    } else {
        alert("⚠️ Bitte schreiben Sie etwas.");
    }
});

downloadBtn.addEventListener("click", () => {
    downloadBtn.classList.add("downloading");
    
    const currentSongInfo = songs[currentSongIndex];
    downloadTrigger.href = currentSongInfo.src;
    downloadTrigger.download = currentSongInfo.title.replace(/\s+/g, '_') + "_Nostaljik.mp3";
    downloadTrigger.click();

    setTimeout(() => {
        downloadBtn.classList.remove("downloading");
        alert("🎵 " + currentSongInfo.title + " wird heruntergeladen!");
    }, 1200);
});

playlistToggleBtn.addEventListener("click", () => {
    playlistModal.classList.add("open");
});

closePlaylistBtn.addEventListener("click", () => {
    playlistModal.classList.remove("open");
});

loadSong(0);
loadPlaylist();
audio.volume = 0.7;
