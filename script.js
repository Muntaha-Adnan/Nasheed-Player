document.addEventListener("DOMContentLoaded", function() {


  let currentIndex=0;
 let player = document.getElementById("myPlayer");
const nasheeds = [
  {
    title: "45 Minutes",   // ← Nasheed name shown on screen
    artist: "Traditional",            // ← Artist name
    src: "/nasheeds/45 Minutes.mp3",        // ← Your mp3 filename
    cover: "icons/pic1.jpg"        // ← Your cover image path
  },
  // Add more like this ↓
  {
    title: "Allah Allah",
    artist: "Yusuf Al Ayub",
    src: "/nasheeds/Allah Allah.mp3",
    cover: "icons/pic2.jpg"
  },
  {
    title: "My Messenger",
    artist: "Muhammad Al Muqit",
    src: "/nasheeds/My Messenger.mp3",
    cover: "icons/pic7.jpg"
  },
  {
    title: "Oh Lord of Existence",
    artist: "Muhammad Al Muqit",
    src: "/nasheeds/Oh Lord of the Existence.mp3",
    cover: "icons/pic4.jpg"
  },
  {
    title: "Ya Rabi",
    artist: "Abdulah Aljarallah",
    src: "/nasheeds/Ya Rabi.mp3",
    cover: "icons/pic5.jpg"
  },
  {
    title: "The Way of Tears",
    artist: "Muhammad Al Muqit",
    src: "/nasheeds/the way of tears.mp3",
    cover: "icons/pic6.jpg"
  },

 {
    title: "Oh My Hope",
    artist: "Muhammad Al Muqit",
    src: "/nasheeds/Oh My Hope.mp4",
    cover: "icons/pic4.jpg"
  },
];

function loadNasheed(index) {
  let cover  = document.getElementById("myCover");
  let title  = document.getElementById("trackTitle");
  let artist = document.getElementById("trackArtist");

  player.src = nasheeds[index].src;
  player.load(); 
  cover.src  = nasheeds[index].cover;
  title.textContent = nasheeds[index].title;
  artist.textContent = nasheeds[index].artist;
}
function nextNasheed() {
  if(isShuffle) {
    // random index pick karo
    let random = Math.floor(Math.random() * nasheeds.length);
    currentIndex = random;
  } else {
    currentIndex++;
    if(currentIndex > nasheeds.length - 1) {
      currentIndex = 0;
    }
  }
  loadNasheed(currentIndex);
}

function prevNasheed() {
  currentIndex--;
  if(currentIndex < 0) {
    currentIndex = nasheeds.length - 1;
  }
  loadNasheed(currentIndex);
}

document.getElementById("btnNext").addEventListener("click", function() {
  nextNasheed();
  player.play();
  document.getElementById("playIcon").style.display = "none";
  document.getElementById("pauseIcon").style.display = "block";
});

document.getElementById("btnPrev").addEventListener("click", function() {
  prevNasheed();
  player.play();
  document.getElementById("playIcon").style.display = "none";
  document.getElementById("pauseIcon").style.display = "block";
});

let isShuffle = false; // shuffle off hai by default

document.getElementById("btnShuffle").addEventListener("click", function() {
  
  isShuffle = !isShuffle; // har baar click pe on/off hoga

 if(isShuffle) {
    this.classList.add("active");    // dot aayegi
  } else {
    this.classList.remove("active"); // dot jayegi
  }

});

let isRepeat = false;

document.getElementById("btnRepeat").addEventListener("click", function() {
  
  isRepeat = !isRepeat;

  if(isRepeat) {
    this.classList.add("active");    // dot aayegi
  } else {
    this.classList.remove("active"); // dot jayegi
  }

});





function playPause() {
 
  let icon   = document.getElementById("playIcon");

  if(player.paused) {
    player.play();
    icon.classList.replace("fa-play", "fa-pause");
  } else {
    player.pause();
    icon.classList.replace("fa-pause", "fa-play");
  }
}

// Progress bar update karta rahe jab nasheed chal raha ho

player.addEventListener("timeupdate", function() {
  
  // Current time update karo
  let current = player.currentTime;
  let mins = Math.floor(current / 60);
  let secs = Math.floor(current % 60);
  if(secs < 10) secs = "0" + secs;
  document.getElementById("currentTime").textContent = mins + ":" + secs;

  // Total time update karo
  let total = player.duration;
  if(!isNaN(total)) {
    let tMins = Math.floor(total / 60);
    let tSecs = Math.floor(total % 60);
    if(tSecs < 10) tSecs = "0" + tSecs;
    document.getElementById("totalTime").textContent = tMins + ":" + tSecs;
  }

  // Pink fill update karo
  let percent = (current / player.duration) * 100;
  document.getElementById("progressFill").style.width = percent + "%";

   if(player.currentTime === player.duration && isRepeat) {
    player.currentTime = 0;
    player.play();
  }

  if(player.currentTime === player.duration && !isRepeat) {
    nextNasheed();
    player.play();
    document.getElementById("playIcon").style.display = "none";
    document.getElementById("pauseIcon").style.display = "block";
}

});

document.getElementById("btnPlay").addEventListener("click", function() {
  
  if(player.paused) {
    player.play();
    document.getElementById("playIcon").style.display = "none";   // play icon chupao
    document.getElementById("pauseIcon").style.display = "block"; // pause icon dikhao
  } else {
    player.pause();
    document.getElementById("playIcon").style.display = "block";  // play icon dikhao
    document.getElementById("pauseIcon").style.display = "none";  // pause icon chupao
  }

});

// Playlist items banao
function renderPlaylist(filter) {
  let container = document.getElementById("playlistItems");
  container.innerHTML = "";

  let list = filter === "fav" 
    ? nasheeds.filter((n, i) => favourites.includes(i)) 
    : nasheeds;

  if(list.length === 0) {
    container.innerHTML = "<p style='color:#f492c3; text-align:center; margin-top:20px;'>Favourites will display here once you add them!</p>";
    return;
  }

  list.forEach(function(nasheed, i) {
    let realIndex = filter === "fav" ? nasheeds.indexOf(nasheed) : i;
    let div = document.createElement("div");
    div.classList.add("playlist-item");
    if(realIndex === currentIndex) div.classList.add("active");

    div.innerHTML = `
      <img src="${nasheed.cover}" onerror="this.style.background='#f492c3'" />
      <div class="playlist-item-info">
        <div class="item-title">${nasheed.title}</div>
        <div class="item-artist">${nasheed.artist}</div>
      </div>
    `;

    div.addEventListener("click", function() {
      currentIndex = realIndex;
      loadNasheed(currentIndex);
      player.play();
      document.getElementById("playIcon").style.display = "none";
      document.getElementById("pauseIcon").style.display = "block";
      closePanel();
    });

    container.appendChild(div);
  });
}

// Panel open/close
function closePanel() {
  document.getElementById("playlistPanel").classList.remove("open");
}

// Favourites array
let favourites = [];

// Bars button
// YEH SAHI HAI ✅
document.getElementById("barsBtn").addEventListener("click", function() {
  document.getElementById("playlistPanel").classList.add("open");
  renderPlaylist("all");
  document.getElementById("tabAll").classList.add("active");
  document.getElementById("tabFav").classList.remove("active");
});

// Close button
document.getElementById("closePlaylist").addEventListener("click", closePanel);

// Tabs
document.getElementById("tabAll").addEventListener("click", function() {
  this.classList.add("active");
  document.getElementById("tabFav").classList.remove("active");
  renderPlaylist("all");
});

document.getElementById("tabFav").addEventListener("click", function() {
  this.classList.add("active");
  document.getElementById("tabAll").classList.remove("active");
  renderPlaylist("fav");
});

// Heart button — favourites mein add/remove
document.getElementById("btnHeart").addEventListener("click", function() {
  this.classList.toggle("liked");
  
  if(favourites.includes(currentIndex)) {
    favourites = favourites.filter(i => i !== currentIndex); // remove
  } else {
    favourites.push(currentIndex); // add
  }
});

document.getElementById("volumeSlider").addEventListener("input", function() {
  player.volume = this.value;
});

document.getElementById("progressBar").addEventListener("click", function(e) {
  
  let barWidth = this.offsetWidth;         // progress bar ki total width
  let clickX = e.offsetX;                  // click kahan kiya
  let percent = clickX / barWidth;         // percentage calculate karo
  
  player.currentTime = percent * player.duration;  // us jagah jump karo
  
});

// Page khulte hi pehla nasheed load ho
loadNasheed(0);

  // ... baaki sara code yahan andar

});





