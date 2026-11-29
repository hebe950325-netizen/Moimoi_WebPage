$(document).ready(function () {
    // =====變數=====
    let gameScore = 0;
    let gameTime = 30;
    let gameTimer;
    let spawnTimer;
    let bestScore = localStorage.getItem('roach_best') || 0;
    const splatSound = new Audio('./assets/audio/splat.mp3');
    const screamSound = new Audio('./assets/audio/scream.mp3');
    const successSound = new Audio('./assets/audio/success.mp3');

    // =====函式=====
    function playSound(sound, startTime = 0) {
        sound.currentTime = startTime;
        sound.play().catch(err => {
            console.log(err);
        });
    }
    function hideAllScreens() {
        $('.game-screen').hide();
    }
    function showStartScreen() {
        hideAllScreens();
        $('.game-start').show();
    }
    //倒數
    function startCountdown() {
        hideAllScreens();
        $('.game-countdown').css('display', 'flex');
        let count = 3;
        $('#game-count-number').text(count);

        const timer = setInterval(() => {
            count--;
            $('#game-count-number').text(count);
            if (count <= 0) {
                clearInterval(timer);
                startGame();
            }
        }, 1000);
    }
    function startGame() {
        console.log("遊戲開始");
        hideAllScreens();
        $('.game-play').css('display', 'flex');
        gameScore = 0;
        gameTime = 30;
        $('#game-score').text(gameScore);
        $('#game-timer').text(gameTime);
        $('#game-area').html(`<div id="flyswatter"></div>`);

        spawnTarget();
        scheduleNextSpawn();
        gameTimer =
            setInterval(() => {
                gameTime--;
                $('#game-timer').text(gameTime);
                if (gameTime <= 0) {
                    finishGame();
                }
            }, 1000);
    }
    function scheduleNextSpawn() {
        if (gameTime <= 0) return;
        const delay =
            300 + Math.random() * 900;
        spawnTimer = setTimeout(() => {
            spawnTarget();
            scheduleNextSpawn();
        }, delay);
    }
    //生成
    function spawnTarget() {
        $('#game-area .game-target').remove();

        const area = $('#game-area');
        const width = area.width();
        const height = area.height();
        const isTeacher = Math.random() < 0.15;
        const img = isTeacher ? './assets/img/game_teacher.png' : './assets/img/game_roach.png';
        const target = $('<div class="game-target"></div>');
        if (isTeacher) {
            // console.log("生成老師");
            target.addClass('teacher-target');
        }
        target.html(`<img src="${img}">`);
        target.css({
            left: Math.random() * (width - 120),
            top: Math.random() * (height - 120)
        });
        if (!isTeacher) {
            target.css(
                'transform',
                `rotate(${Math.random() * 360}deg)`
            );
        }
        area.append(target);
    }
    //結束
    function finishGame(hitTeacher = false) {
        console.log("遊戲結束");
        clearInterval(gameTimer);
        clearTimeout(spawnTimer);
        $('#game-area').empty();
        hideAllScreens();

        $('.game-end').css('display', 'flex');
        $('#game-final-score').text(gameScore);
        if (gameScore > bestScore) {
            bestScore = gameScore;
            localStorage.setItem('roach_best', bestScore);
            $('#game-best-score').text(bestScore);
        }
        if (hitTeacher) {
            $('#game-end-title').text('遊戲結束');
            $('#game-end-message').text('你打錯東西啦！');
            playSound(screamSound, 0.7);
            return;
        }

        let msg = '';
        if (gameScore < 3) {
            msg = '你真的有認真打嗎？';
        }
        else if (gameScore < 10) {
            msg = '你抓的bug還不夠多，再加油吧！';
        }
        else if (gameScore < 20) {
            msg = '看來你越來越上手了';
        }
        else if (gameScore < 30) {
            msg = '你抓到了好多蟲，真厲害！';
        }
        else {
            msg = '你簡直是一隻滅蟑團隊！';
        }
        $('#game-end-title').text('時間到！');
        $('#game-end-message').text(msg);
        playSound(successSound);
    }


    // =====監聽=====
    //開始
    $('#game-start-btn,#game-restart-btn').click(function () {
        startCountdown();
    });

    //點及
    $(document).on('click', '.game-target', function () {
        if ($(this).hasClass('teacher-target')) {
            finishGame(true);
            return;
        }
        playSound(splatSound);

        gameScore++;
        $('#game-score').text(gameScore);
        $(this).remove();
    });
    $('#game-area').on('mousemove', function (e) {
        const areaOffset = $(this).offset();
        // console.log("移動蒼蠅拍");
        $('#flyswatter').css({
            left: e.pageX - areaOffset.left - 40,
            top: e.pageY - areaOffset.top - 25
        });
    });
    $('#game-area').on('mousedown', function () {
        // console.log("按下蒼蠅拍");
        $('#flyswatter').css({
            backgroundImage: "url('./assets/img/game_hitAfter.png')"
        });
    });
    $('#game-area').on('mouseup', function () {
        $('#flyswatter').css({
            backgroundImage: "url('./assets/img/game_hitBefore.png')"
        });
    });

    $('#game-best-score').text(bestScore);
    showStartScreen();
});