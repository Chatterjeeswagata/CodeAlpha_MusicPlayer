let playlist = [
    {
        title: "shape of you",
        artist: "Ed sheeran",
        src: "music/Shape-Of-You.Mp3"
    },
    {
        title: "Rozana",
        artist: "Shreya Ghosal",
        src: "music/Rozana.mp3"
    },
    {
        title: "kesariya",
        artist: "Arijit sing",
        src: "music/Kesariya.mp3"
    },
];

let index = 0;
let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let playBtn = document.getElementById("play");
let prevBtn = document.getElementById("prev");
let nextBtn = document.getElementById("next");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");
let playlistUI = document.getElementById("playlist");

function loadSong(i) {
    audio.src = playlist[i].src;
    title.textContent = playlist[i].title;
    artist.textContent = playlist[i].artist;
}

loadSong(index);

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸️";
    } else {
        audio.pause();
        playBtn.textContent = "▶️";
    }
});

nextBtn.addEventListener("click", () => {
    index = (index + 1) % playlist.length;
    loadSong(index);
    audio.play();
});

prevBtn.addEventListener("click", () => {
    index = (index - 1 + playlist.length) % playlist.length;
    loadSong(index);
    audio.play();
});

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value * audio.duration) / 100;
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Playlist UI
playlist.forEach((song, i) => {
    let li = document.createElement("li");
    li.textContent = song.title;
    li.onclick = () => {
        index = i;
        loadSong(index);
        audio.play();
    };
    playlistUI.appendChild(li);
});