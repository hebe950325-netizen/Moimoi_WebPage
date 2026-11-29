$(document).ready(function () {
    // =====變數=====
    let musicIndex = 0;
    let isPlaying = false;
    const musics = [
        {
            name: 'Chill Hi Hi',
            author: 'by PulseBox from Pixabay',
            src: './assets/audio/Lofi_01.mp3'
        },
        {
            name: 'How Sing Ching',
            author: 'by Nikita Kondrashev from Pixabay',
            src: './assets/audio/Lofi_02.mp3'
        },
        {
            name: 'Fun Song',
            author: 'Music by SolarFLEX from Pixabay',
            src: './assets/audio/Lofi_03.mp3'
        }
    ];
    const musicAudio = new Audio(musics[musicIndex].src);
    const $musicWindow = $('[data-window="music"]');
    const $musicName = $('.music-name');
    const $musicAuthor = $('.music-author');
    const $musicPlayIcon = $('#music-play-btn img');
    const $musicProgressDot = $('.music-progress-dot');

    // =====函式=====
    // 更新 音樂資訊
    function updateMusic() {
        console.log("音樂更新");
        musicAudio.src = musics[musicIndex].src;
        musicAudio.currentTime = 0;
        $musicName.text(musics[musicIndex].name);
        $musicAuthor.text(musics[musicIndex].author);
        updateProgress();
        if (isPlaying) {
            musicAudio.play();
        }
    }

    // 播放
    function playMusic() {
        console.log("音樂播放");
        isPlaying = true;
        musicAudio.play();
        $musicPlayIcon.attr('src', './assets/img/pause_icon.png');
    }

    // 暫停
    function pauseMusic() {
        console.log("音樂暫停");
        isPlaying = false;
        musicAudio.pause();
        $musicPlayIcon.attr('src', './assets/img/play_icon.png');
    }

    // 關閉 重置
    function resetMusic() {
        pauseMusic();
        musicAudio.currentTime = 0;
        updateProgress();
    }

    // 更新 進度條
    function updateProgress() {
        const duration = musicAudio.duration || 0;
        const currentTime = musicAudio.currentTime || 0;
        const percent = duration === 0 ? 0 : currentTime / duration;
        $musicProgressDot.css('left', `calc(${percent * 100}% - ${percent * 18}px)`);
    }

    // 切換歌曲
    function changeMusicIndex(step) {
        musicIndex += step;
        if (musicIndex < 0) {
            musicIndex = musics.length - 1;
        } else if (musicIndex >= musics.length) {
            musicIndex = 0;
        }
        updateMusic();
    }

    // =====監聽=====
    // 點擊 播放暫停
    $('#music-play-btn').on('click', function () {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });

    // 打開 Music 自動播放
    $('.open-window[data-open="music"]').on('click', function () {
        playMusic();
    });

    // 點擊 上一首
    $('#music-prev-btn').on('click', function () {
        changeMusicIndex(-1);
    });

    // 點擊 下一首
    $('#music-next-btn').on('click', function () {
        changeMusicIndex(1);
    });

    // 音樂進度
    $(musicAudio).on('timeupdate', function () {
        updateProgress();
    });

    // 播完 下一首
    $(musicAudio).on('ended', function () {
        changeMusicIndex(1);
    });

    // 關閉視窗時暫停並重置
    $musicWindow.find('.close').on('click', function () {
        resetMusic();
    });
});
