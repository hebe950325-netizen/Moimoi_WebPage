$(document).ready(function () {
    // 建立 日期
    function updateClock() {
        const now = new Date();
        const dateStr = `${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()}`;
        const timeStr = now.toLocaleTimeString('zh-TW', { hour12: true, hour: '2-digit', minute: '2-digit' });
        $('.taskbar-clock').text(`${timeStr} ${dateStr}`);
    }
    updateClock();
    setInterval(updateClock, 1000);

    const clickSound = new Audio('./assets/audio/click.mp3');
    function playSound(sound) {
        sound.currentTime = 0;
        sound.play().catch(err => {
            console.log(err);
        });
    }

    // 點擊 按鈕音效
    $(document).on('click', 'button', function () {
        playSound(clickSound);
    });
});