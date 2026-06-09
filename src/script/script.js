songs = [
    {
        title: "javaher",
        singer: "Farzad Farzin"
    },
    {
        title: "aram aram",
        singer: "arun afshar"
    },
    {
        title: "Medley",
        singer: "Farzad Farzin"
    }
]


let audio = document.querySelector('audio');



// buttons
let playBtn = document.querySelector('.play');
let pauseBtn = document.querySelector('.pause');
let nextBtn = document.querySelector('.forward');
let preBtn = document.querySelector('.backward');
let timeLine = document.querySelector('.player__time-line--pass');
let timeLineBar = document.querySelector('.player__time-line');



// elements
let img = document.querySelector('.player__img');
let title = document.querySelector('.player__info--title');
let singer = document.querySelector('.player__info--singer');
let total = document.querySelector('.player__time--total');
let current = document.querySelector('.player__time--current');


// general variables
let audioIndex = 0;





function playFunction() {
    audio.src = `./src/musics/${songs[audioIndex].title}.mp3`
    title.textContent = songs[audioIndex].title;
    singer.textContent = songs[audioIndex].singer;
    img.style.backgroundImage = `url('./src/musics/${songs[audioIndex].title}.jpg')`;
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
    // time 
    audio.play()

    setTimeout(() => {
        let Tmin = Math.trunc(audio.duration / 60)
        let Tsec = Math.trunc(audio.duration % 60)

        if (Tsec) {

            if (Tsec > 9) {
                total.textContent = `${Tmin}:${Tsec}`
            } else {
                total.textContent = `${Tmin}:0${Tsec}`

            }
        }

    }, 100)

    setInterval(() => {
        let Cmin = Math.trunc(audio.currentTime / 60)
        let Csec = Math.trunc(audio.currentTime % 60)
        if (Csec > 9) {
            current.textContent = `${Cmin}:${Csec}`
        } else {
            current.textContent = `${Cmin}:0${Csec}`
        }

        timeLine.style.width = `${((audio.currentTime / audio.duration) * 100).toFixed(2)}%`
        if (audio.currentTime === audio.duration) {
            pauseBtn.style.display = 'none';
            playBtn.style.display = 'inline-block';
            if (audioIndex != songs.length - 1) {

                nextFunction()
            }
        }


    }, 1000)




}

function pauseFunction() {
    audio.pause()
    playBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
}


function nextFunction() {
    if (audioIndex === songs.length - 1) {
        audioIndex = 0;
        playFunction()
    } else {
        audioIndex++;
        playFunction()
    }
}
function preFunction() {
    if (audioIndex === 0) {
        audioIndex = songs.length - 1;
        playFunction()
    } else {
        audioIndex--;
        playFunction()
    }
}

playBtn.addEventListener('click', playFunction)
pauseBtn.addEventListener('click', pauseFunction)

nextBtn.addEventListener('click', nextFunction)
preBtn.addEventListener('click', preFunction)


timeLineBar.addEventListener('click', (event) => {
    timeLine.style.width = `${((event.offsetX / timeLineBar.offsetWidth) * 100).toFixed(2)}%`
    audio.currentTime = (event.offsetX / timeLineBar.offsetWidth) * audio.duration

})