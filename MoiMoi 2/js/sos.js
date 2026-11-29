$(document).ready(function () {
    // =====監聽=====
    // 點擊 SOS
    $('.sos-btn').on('click', function () {
        $('.sos-screen').show();
    });

    // 空白鍵 關閉圖片
    $(document).on('keydown', function (e) {
        if (e.key === ' ' && $('.sos-screen').is(':visible')) {
            e.preventDefault();
            $('.sos-screen').hide();
        }
    });
});
