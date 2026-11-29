$(document).ready(function () {
    // =====變數=====
    let trashCount = 0;
    const trashTexts = [
        '我不是在摸魚，我是在幫公司的伺服器降低碳排放。',
        '工作嘛，最重要的就是：「能推就推，能拖就拖，真的不行，假裝在忙」。',
        '[404 Not Found] 您的「工作動力」未找到，請重新投胎或按下 Space 避難。',
        '[執行失敗] 點擊「努力工作.exe」發生未知錯誤，系統將自動跳轉至「發呆.mp4」。',
        '因為【我的貓】今天【心情不好】，我需要請假【陪牠憂鬱】。',
        '因為【床太黏了】今天【物理定律不允許我起床】，我需要請假【對抗地心引力】。',
        '薪水是看病的，摸魚才是賺到的。',
        '[病毒警報] 偵測到高傳染性病毒：「週一綜合症 (MondayBlue.exe)」。潛伏期：5 天。目前尚無疫苗，唯一解藥為：下班。',
        '[連線中斷] 您與網頁伺服器的連線正常，但您與「現實工作」的靈魂連線已斷開。',
        '這件事情由我來負責的話，那大概就沒人負責了。',
        '[相容性錯誤] 您的「社畜人格」與週五下午四點半開的「緊急會議」嚴重衝突，系統即將自主當機。',
        '[警報] 偵測到週遭空氣中「奴性指數」過高，請立刻前往茶水間避難 20 分鐘。',
        '[勞資對等] 既然公司給的是「點到為止」的薪水，那我付出「點到為止」的努力也是很符合邏輯的。',
        '[效率提示] 您今天已經完成了「呼吸」與「眨眼」兩項重大業務，建議適度休息，避免過勞。',
        '[成本控制] 為了幫公司節省辦公室電力，我決定把今天的工作量留到明天，用一天的電做兩天的事。',
        '[狀態異常] 使用者目前處於「心在放假，身在開會」的量子疊加態。請勿試圖與之對話，否則系統會崩潰。'
    ];
    const trashSound = new Audio('./assets/audio/error.mp3');
    const $trashWindow = $('[data-window="trash"]');

    // =====函式=====
    // 隨機垃圾話
    function getTrashText() {
        const index = Math.floor(Math.random() * trashTexts.length);
        return trashTexts[index];
    }

    // 播放音效
    function playTrashSound() {
        console.log("垃圾話音效");
        trashSound.currentTime = 0.5;
        trashSound.play();
    }

    // 更新垃圾話
    function updateTrashText($win) {
        const text = getTrashText();
        $win.find('.trash-text').text(text);
        $win.find('.trash-input').val(text);
        $win.find('.trash-text').show();
        $win.find('.trash-input').hide();
        $win.find('.trash-edit-btn img').attr('src', './assets/img/edit.png');
    }

    // 關閉垃圾話視窗
    function closeTrashWindow($win) {
        if ($win.data('window') === 'trash') {
            windowsControl.toggleWindow($win, false);
            windowsControl.toggleTaskbarIcon($win, false);
        } else {
            $win.addClass('minimized');
            setTimeout(() => $win.remove(), 250);
        }
    }

    // 新增垃圾話視窗
    function appendTrashWindow() {
        trashCount++;
        const maxTop = Math.max(20, $(window).height() - 350 - $('.taskbar').outerHeight() - 20);
        const top = Math.min(120 + trashCount * 20, maxTop);
        const left = 220 + trashCount * 20;
        const $win = $(`
        <div class="window trash-pop-window" style="top: ${top}px; left: ${left}px; height: 350px; width: 520px;">
            <div class="window-title-bar">
                <div class="window-title">I'm Wana Quit</div>
                <div class="window-controls">
                    <div class="close window-control-button trash-close">×</div>
                </div>
            </div>
            <div class="window-content trash-content">
                <button class="trash-edit-btn">
                    <img src="./assets/img/edit.png" alt="edit">
                </button>
                <div class="trash-title">垃圾話：</div>
                <div class="trash-text"></div>
                <textarea class="trash-input"></textarea>
                <div class="trash-buttons">
                    <button class="trash-btn trash-yes-btn">YES</button>
                    <button class="trash-btn trash-no-btn">NO</button>
                </div>
            </div>
        </div>`);

        $('.desktop').append($win);
        $win.draggable({ handle: '.window-title-bar' });
        windowsControl.Pinned($win);
        updateTrashText($win);
        playTrashSound();
    }

    // =====監聽=====
    // 打開 Trash
    $('.open-window[data-open="trash"]').on('click', function () {
        updateTrashText($trashWindow);
        playTrashSound();
    });

    // 點擊 編輯/送出
    $(document).on('click', '.trash-edit-btn', function () {
        const $win = $(this).closest('.window');
        const $text = $win.find('.trash-text');
        const $input = $win.find('.trash-input');
        const $img = $(this).find('img');

        if ($input.is(':visible')) {
            $text.text($input.val());
            $text.show();
            $input.hide();
            $img.attr('src', './assets/img/edit.png');
        } else {
            $input.val($text.text());
            $text.hide();
            $input.show().focus();
            $img.attr('src', './assets/img/sent.png');
        }
    });

    // 點擊 NO 關閉
    $(document).on('click', '.trash-no-btn', function () {
        closeTrashWindow($(this).closest('.window'));
    });

    // 點擊 YES 關閉並新增
    $(document).on('click', '.trash-yes-btn', function () {
        closeTrashWindow($(this).closest('.window'));
        appendTrashWindow();
    });

    // 新增視窗關閉
    $(document).on('click', '.trash-close', function () {
        closeTrashWindow($(this).closest('.window'));
    });
});
