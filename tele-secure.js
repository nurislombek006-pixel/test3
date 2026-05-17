(function() {
    // Ваши точные параметры Telegram бота и администратора
    const TELEGRAM_TOKEN = "8246577579:AAGEP7AFGk0bYcoEIQwIy5_ucHK02Bfzwf8";
    const ADMIN_CHAT_ID = "5305261101";

    window.sendSecureReport = function(userProfile, correctAnswers, totalQuestions, userDevice) {
        // Формирование структуры сообщения с поддержкой разметки Markdown
        const messageText = `📊 *НОВЫЙ ОТЧЕТ [${userDevice}]*\n\n` +
                            `👤 *Пользователь:* ${userProfile}\n` +
                            `✅ *Результат:* ${correctAnswers} из ${totalQuestions}\n` +
                            `🕒 *Время:* ${new Date().toLocaleString()}\n\n` +
                            `💻 _Админ: @nurislombekm_`;

        const apiUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
        
        const payload = JSON.stringify({
            chat_id: ADMIN_CHAT_ID,
            text: messageText,
            parse_mode: 'Markdown'
        });

        // Отправка запроса с использованием современной и отказоустойчивой технологии sendBeacon
        if (navigator.sendBeacon) {
            const blob = new Blob([payload], { type: 'application/json' });
            navigator.sendBeacon(apiUrl, blob);
        } else {
            // Резервный метод для совместимости со старыми браузерами
            const xhr = new XMLHttpRequest();
            xhr.open('POST', apiUrl, true);
            xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.send(payload);
        }
    };
})();