let progress = document.getElementById("progress");
let song = document.getElementById("song");
let playPause = document.getElementById("play-pause")
let ctrlIcon = document.getElementById("ctrlicon");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let image = document.getElementById("image");
let songs = [{
    name: "music1",
    title: "Skyline Drift",
    artist: "Nova Pulse"
},
{
    name: "music2",
    title: "Crystal Echoes",
    artist: "Luna Mirage"
},
{
    name: "music3",
    title: "Midnight Horizon",
    artist: "AeroZen"
}]

function loadSong(songs){
    title.textContent = songs.title;
    artist.textContent = songs.artist;
    song.src = `${songs.name}.mp3`;
    image.src = `${songs.name}.jpg`;
}


let songIndex = 0;
loadSong(songs[songIndex]);

song.addEventListener("loadedmetadata" , () => {
    progress.max = song.duration;
    
})

 setInterval(()=>{
        progress.value = song.currentTime
    },500)

playPause.addEventListener('click', ()=>{
   if(ctrlIcon.classList.contains("fa-play")){
    song.play();
   ctrlIcon.classList.remove("fa-play");
   ctrlIcon.classList.add("fa-pause");
   }
   else{
    song.pause();
    ctrlIcon.classList.add("fa-play");
   ctrlIcon.classList.remove("fa-pause");
   }

  

})

progress.addEventListener("input", ()=>{
    song.play();
    song.currentTime = progress.value;
    ctrlIcon.classList.remove("fa-play");
   ctrlIcon.classList.add("fa-pause");
})





next.addEventListener('click', ()=>{
    songIndex = (songIndex + 1)% songs.length;
    loadSong(songs[songIndex])
    song.play();

    ctrlIcon.classList.remove("fa-play");
   ctrlIcon.classList.add("fa-pause");
   

  
})

prev.addEventListener('click', ()=>{
    songIndex = (songIndex - 1 + songs.length)% songs.length;

    loadSong(songs[songIndex]);
    
     song.play();
    ctrlIcon.classList.remove("fa-play");
   ctrlIcon.classList.add("fa-pause");
   

})






// Volume toggle functionality
const volumeSlider = document.getElementById('volume');
const volumeBtn = document.getElementById('volumeBtn');
const volumeSliderContainer = document.getElementById('volumeSliderContainer');

// Toggle volume slider visibility
volumeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    volumeSliderContainer.classList.toggle('show');
});

// Close volume slider when clicking outside
document.addEventListener('click', (e) => {
    if (!volumeSliderContainer.contains(e.target) && !volumeBtn.contains(e.target)) {
        volumeSliderContainer.classList.remove('show');
    }
});

// Volume control
volumeSlider.addEventListener('input', () => {
    song.volume = volumeSlider.value;
    
    // Update volume icon based on volume level
    const volumeIcon = volumeBtn.querySelector('i');
    if (volumeSlider.value == 0) {
        volumeIcon.className = 'fas fa-volume-mute';
    } else if (volumeSlider.value < 0.5) {
        volumeIcon.className = 'fas fa-volume-down';
    } else {
        volumeIcon.className = 'fas fa-volume-up';
    }
});

// Mute toggle on volume button double click or alt+click
volumeBtn.addEventListener('dblclick', () => {
    if (audio.volume > 0) {
        volumeSlider.value = 0;
        song.volume = 0;
        volumeBtn.querySelector('i').className = 'fas fa-volume-mute';
    } else {
        volumeSlider.value = 0.7;
        song.volume = 0.7;
        volumeBtn.querySelector('i').className = 'fas fa-volume-up';
    }
});
