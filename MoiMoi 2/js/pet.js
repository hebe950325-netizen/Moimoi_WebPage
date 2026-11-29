$(document).ready(function () {
    const pet = $('.pet');
    const box = $('.pet-movebox');

    function moveFish() {
        const boxWidth = box.width();
        const boxHeight = box.height();
        const fishWidth = pet.outerWidth();
        const fishHeight = pet.outerHeight();
        const newX = Math.random() * (boxWidth - fishWidth);
        const newY = Math.random() * (boxHeight - fishHeight);
        const currentX = parseFloat(pet.css('left')) || 0;

        if (newX < currentX) {
            pet.addClass('face-left');
        } else {
            pet.removeClass('face-left');
        }
        pet.css({
            left: newX,
            top: newY
        });
    }
    moveFish();
    setInterval(moveFish, 2500);

    // ======按住====================
    let holdTimer;
    let heartInterval;
    const bubbleSound = new Audio('./assets/audio/bubbles.mp3');
    bubbleSound.loop = true;

    $('.pet img').on('mousedown', function () {
        const $pet = $(this).parent();
        bubbleSound.currentTime = 0;
        bubbleSound.play();
        holdTimer = setTimeout(function () {
            $pet.addClass('shake');
            heartInterval = setInterval(function () {
                const fishOffset = $pet.offset();
                const fishWidth = $pet.outerWidth();
                const fishHeight = $pet.outerHeight();
                createHeart(
                    fishOffset.left + fishWidth / 2 + (Math.random() * 40 - 20),
                    fishOffset.top + fishHeight / 3 + (Math.random() * 20 - 10)
                );
            }, 200);
        }, 300);
    });

    $(document).on('mouseup', function () {
        clearTimeout(holdTimer);
        clearInterval(heartInterval);
        bubbleSound.pause();
        bubbleSound.currentTime = 0;
        $('.pet').removeClass('shake');
    });

    // =====愛心=====================
    function createHeart(x, y) {
        const heart = $('<img class="heart" src="./assets/img/heart.png">');
        $('body').append(heart);
        heart.css({
            left: x,
            top: y
        });
        setTimeout(function () {
            heart.remove();
        }, 1500);
    }
});
