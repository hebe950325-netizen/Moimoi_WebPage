$(document).ready(function () {
    // =====變數=====
    let currentInput = '0';
    let prevInput = '';
    let operator = null;
    let isCalculated = false;
    const $screen = $('.cal-screen');

    // =====函式=====
    // 螢幕顯示
    function updateDisplay() {
        console.log("螢幕更新");
        let screenStr = '';
        if (prevInput !== '') {
            let opText = operator;
            if (operator === '*') opText = '×';
            if (operator === '/') opText = '÷';
            screenStr = `${prevInput} ${opText} ${currentInput}`;
        } else {
            screenStr = currentInput;
        }
        $screen.text(screenStr);
    }
    //計算
    function calculate(a, b, op) {
        console.log("計算");
        let result = 0;
        switch (op) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/':
                result = b === 0 ? 'Error' : a / b;
                break;
            default: return b;
        }
        if (typeof result === 'number') {
            result = parseFloat(result.toFixed(8));
        }
        return result.toString();
    }
    // 重置
    function resetCal() {
        currentInput = '0';
        prevInput = '';
        operator = null;
        isCalculated = false;
        updateDisplay();
    }
    // =====監聽=====
    // 點擊 數字
    $('.btn-num').on('click', function () {
        const num = $(this).text();
        if (isCalculated) {
            currentInput = num;
            isCalculated = false;
        } else {
            if (currentInput === '0') {
                currentInput = num; //覆蓋
            } else {
                currentInput += num;
            }
        }
        updateDisplay();
    });

    // 點擊 小數點
    $('.btn-dot').on('click', function () {
        if (isCalculated) {
            currentInput = '0.';
            isCalculated = false;
            updateDisplay();
            return;
        }
        if (!currentInput.includes('.')) {
            if (currentInput === '') {
                currentInput = '0.';
            } else {
                currentInput += '.';
            }
            updateDisplay();
        }
    });

    // 點擊 運算子
    $('.btn-op').on('click', function () {
        const nextOperator = $(this).data('op');
        // 接前一次的結果
        if (isCalculated) {
            isCalculated = false;
        }
        // 有算式又按運算
        if (prevInput !== '' && currentInput !== '') {
            prevInput = calculate(parseFloat(prevInput), parseFloat(currentInput), operator);
        } else if (prevInput === '') {
            prevInput = currentInput;
        }
        operator = nextOperator;
        currentInput = '';
        updateDisplay();
    });

    // 點擊 等號 觸發計算
    $('.btn-equal').on('click', function () {
        // 不處理例子
        if (!operator || currentInput === '') return;
        const result = calculate(parseFloat(prevInput), parseFloat(currentInput), operator);

        currentInput = result;
        prevInput = '';
        operator = null;
        isCalculated = true;
        $screen.text(result);
    });

    // 點擊 AC
    $('.btn-clear').on('click', function () {
        resetCal();
    });

    // 關閉視窗 重置
    $('[data-window="cal"]').find('.close').on('click', function () {
        resetCal();
    });
});