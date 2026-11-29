$(document).ready(function () {
    // =====變數=====
    const $windows = $('.window').hide();
    $windows.draggable({ handle: '.window-title-bar' });
    // =====視窗函式=====
    window.windowsControl = {
        // 建立 工具列圖示
        toggleTaskbarIcon(win, show) {
            const name = win.data('window');
            const $existing = $(`.taskbar-icon[data-task="${name}"]`);
            //插入
            if (show && $existing.length === 0) {
                console.log("開啟" + name + "視窗");
                $('.taskbar-icons').append(`
                <div class="taskbar-icon active" data-task="${name}">
                    <img src="${win.data('icon') || ''}">
                </div>`);
            } else if (!show) {
                console.log("關閉" + name + "視窗");
                $existing.remove();
            }
        },
        // 建立 視窗動畫
        toggleWindow(win, isShow) {
            if (isShow) {
                // console.log("放大動畫");
                win.show();
                windowsControl.Pinned(win);
                setTimeout(() => win.removeClass('minimized'), 10);
            } else {
                // console.log("縮小動畫");
                win.addClass('minimized');
                setTimeout(() => win.hide(), 250);
            }
        },
        // 建立 置頂
        Pinned(target) {
            $windows.css('z-index', 10);
            $(target).css('z-index', 998);
        }
    }
    // =====監聽=====
    // 開啟
    $('.open-window').click(function (e) {
        e.preventDefault();
        const win = $(`[data-window="${$(this).data('open')}"]`);
        windowsControl.toggleTaskbarIcon(win, true);
        windowsControl.toggleWindow(win, true);
    });
    // 關閉
    $('.close').click(function () {
        const win = $(this).closest('.window');
        windowsControl.toggleWindow(win, false);
        windowsControl.toggleTaskbarIcon(win, false);
    });
    // 最小化
    $('.minimize').click(function () {
        const win = $(this).closest('.window');
        windowsControl.toggleWindow(win, false);
        windowsControl.toggleTaskbarIcon(win, true);
    });

    // 點擊工作列圖示
    $(document).on('click', '.taskbar-icon', function () {
        const win = $(`[data-window="${$(this).data('task')}"]`);
        windowsControl.toggleWindow(win, !win.is(':visible'));
    });
    // 視窗置頂
    $(document).on('mousedown', '.window', function () {
        windowsControl.Pinned(this);
    });
});