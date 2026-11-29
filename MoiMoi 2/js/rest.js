$(document).ready(function () {
    // =====變數=====
    let chargeInterval;
    let closeTimer;
    const chil_positions = [
        30, 105, 180
    ];
    const $restWindow = $('[data-window="rest"]');
    const $battery = $('.battery');
    // =====函式=====
    //建立
    function creatRestWindow() {
        if (!$restWindow.is(':visible')) {
            console.log("彈出休息視窗");
            // windowsControl.toggleTaskbarIcon(win, true);
            windowsControl.toggleWindow($restWindow, true);
            windowsControl.Pinned($restWindow);
        }
    }
    creatRestWindow();

    //充電事件
    function startCharge() {
        if ($battery.data('charging')) return;
        $battery.data('charging', true);
        let currentBar = $battery.find('.battery-chil').length;
        chargeInterval = setInterval(() => {
            if (currentBar < chil_positions.length) {
                $battery.append(`
                    <div class="battery-chil" style="left:${chil_positions[currentBar]}px;"></div>
                `);
                currentBar++;
            }
        }, 1000);
        //關閉
        closeTimer = setTimeout(() => {
            $restWindow.addClass('minimized');
            setTimeout(() => {
                console.log("關閉休息視窗");
                windowsControl.toggleWindow($restWindow, false);
                // windowsControl.toggleTaskbarIcon(win, false);
                $battery.find('.battery-chil').remove();
                $battery.removeData('charging');
                waited();
            }, 250);
        }, 3800);
    }

    function stopCharge() {
        clearInterval(chargeInterval);
        clearTimeout(closeTimer);
        $battery.removeData('charging');
    }

    function waited() {
        const delay =
            30000 + Math.random() * 30000;
        console.log(
            `下次休息提醒：${Math.round(delay / 1000)}秒後`
        );
        setTimeout(creatRestWindow, delay);
    }

    // =====監聽=====
    $battery
        .on('mouseenter', startCharge)
        .on('mouseleave', stopCharge);
});