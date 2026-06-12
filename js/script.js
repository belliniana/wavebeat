const audio =
    document.getElementById(
        "audio"
    );

const cover =
    document.getElementById(
        "cover"
    );

const musicTitle =
    document.getElementById(
        "musicTitle"
    );

const artist =
    document.getElementById(
        "artist"
    );

const playBtn =
    document.getElementById(
        "playBtn"
    );

const prevBtn =
    document.getElementById(
        "prevBtn"
    );

const nextBtn =
    document.getElementById(
        "nextBtn"
    );

const progress =
    document.getElementById(
        "progress"
    );

const currentTimeEl =
    document.getElementById(
        "currentTime"
    );

const durationEl =
    document.getElementById(
        "duration"
    );

const volume =
    document.getElementById(
        "volume"
    );

const playlistElement =
    document.getElementById(
        "playlist"
    );

const songs = [

    {
        title: "Música 01",
        artist: "Artista 01",
        file: "assets/music1.mp3",
        cover: "assets/capa1.jpg"
    },

    {
        title: "Música 02",
        artist: "Artista 02",
        file: "assets/music2.mp3",
        cover: "assets/capa2.jpg"
    },

    {
        title: "Música 03",
        artist: "Artista 03",
        file: "assets/music3.mp3",
        cover: "assets/capa3.jpg"
    }

];

let currentSong = 0;

function loadSong(index) {

    const song =
        songs[index];

    audio.src =
        song.file;

    cover.src =
        song.cover;

    musicTitle.textContent =
        song.title;

    artist.textContent =
        song.artist;

    renderPlaylist();

}

function playSong() {

    audio.play();

    playBtn.textContent =
        "⏸";
}

function pauseSong() {

    audio.pause();

    playBtn.textContent =
        "▶";
}

playBtn.addEventListener(
    "click",
    () => {

        if (audio.paused) {

            playSong();

        } else {

            pauseSong();

        }

    });

nextBtn.addEventListener(
    "click",
    () => {

        currentSong++;

        if (
            currentSong >= songs.length
        ) {

            currentSong = 0;

        }

        loadSong(currentSong);

        playSong();

    });

prevBtn.addEventListener(
    "click",
    () => {

        currentSong--;

        if (
            currentSong < 0
        ) {

            currentSong =
                songs.length - 1;

        }

        loadSong(currentSong);

        playSong();

    });

audio.addEventListener(
    "timeupdate",
    () => {

        progress.max =
            audio.duration;

        progress.value =
            audio.currentTime;

        currentTimeEl.textContent =
            formatTime(
                audio.currentTime
            );

        durationEl.textContent =
            formatTime(
                audio.duration
            );

    });

progress.addEventListener(
    "input",
    () => {

        audio.currentTime =
            progress.value;

    });

volume.addEventListener(
    "input",
    () => {

        audio.volume =
            volume.value;

    });

audio.addEventListener(
    "ended",
    () => {

        nextBtn.click();

    });

function formatTime(time) {

    const min =
        Math.floor(time / 60);

    const sec =
        Math.floor(time % 60);

    return `${String(min)
        .padStart(2, "0")}
:
${String(sec)
            .padStart(2, "0")}`;

}

function renderPlaylist() {

    playlistElement.innerHTML = "";

    songs.forEach(
        (song, index) => {

            const li =
                document.createElement(
                    "li"
                );

            li.textContent =
                song.title;

            if (
                index === currentSong
            ) {

                li.classList.add(
                    "active-song"
                );

            }

            li.addEventListener(
                "click",
                () => {

                    currentSong = index;

                    loadSong(index);

                    playSong();

                });

            playlistElement
                .appendChild(li);

        });

}

loadSong(currentSong);