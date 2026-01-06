console.log("Welcome to SOLTER TUNE");


let songIndex = 0;
let audioElement = new Audio("./song/song1.mp4"); 
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');


let songs = [
    { songName: "mudhal kadhal nee", filePath: "./song/song1.mp4", coverPath: "./covers/singer1.jpg" },
    { songName: "oh penne", filePath: "./song/song2.mpeg", coverPath: "./covers/ani.jpg" },
    { songName: "mustafaa mustaffa", filePath: "./song/song3.mpeg", coverPath: "./covers/ar.jpg" },
    { songName: "iravag nee", filePath: "./song/song4.mpeg", coverPath: "./covers/gv.jpg" },
    { songName: "soch na sake", filePath: "./song/5.mp3", coverPath: "./covers/arjith.jpg" },
    { songName: "oru nalaikul", filePath: "./song/6.mp3", coverPath: "./covers/karthick.jpg" },
    { songName: "na pogiren", filePath: "./song/7.mp3", coverPath: "./covers/spb.jpg" },
    { songName: "munbae vaa", filePath: "./song/song8.mpeg", coverPath: "./covers/sheraya.jpg" },
    { songName: "sakarai nivale", filePath: "./song/9.mp3", coverPath: "./covers/thalapathy.jpg" },
    { songName: "pogathe pogathe", filePath: "./song/10.mp3", coverPath: "./covers/u1.jpg" }
];


const songItemContainer = document.querySelector('.songItemContainer');
songs.forEach((song, i) => {
    const songItem = document.createElement('div');
    songItem.classList.add('songItem');
    songItem.innerHTML = `
        <img src="${song.coverPath}" alt="${song.songName}">
        <span class="songName">${song.songName}</span>
        <span class="songlistplay">
            <span class="timestamp">02:00 <i id="${i}" class="far songItemPlay fa-play-circle"></i></span>
        </span>
    `;
    songItemContainer.appendChild(songItem);
});


masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});


const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};


Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});


document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});


document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex <= 0) ? songs.length - 1 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});
