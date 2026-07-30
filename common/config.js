/**
 * common/config.js
 * ------------------------------------------------------------------
 * Общие константы и настройки, которые использует и сервер (Node.js),
 * и клиент (браузер). Держим их в одном месте, чтобы не дублировать
 * "магические" строки (id, классы, порт) в разных частях проекта.
 *
 * Подключение:
 *   - на сервере:  const AppConfig = require('../common/config');
 *   - в браузере:  <script src="/common/config.js"></script>
 *                  затем доступно как window.AppConfig
 */

const AppConfig = {
    // Заголовок страницы
    siteTitle: 'Пример использования основных стилей',

    // Селекторы демонстрационного блока (используются в client/js/dom-examples.js)
    targetElementId: 'myElement',
    targetClassName: 'example',
    newClassName: 'new-class',
    oldClassName: 'old-class',

    // Настройки сервера
    server: {
        port: 8080,
        host: '0.0.0.0',
        // Папки, которые сервер отдаёт как статику
        staticRoots: ['client', 'common'],
    },
};

// Универсальный экспорт: работает и в Node.js (CommonJS), и в браузере
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppConfig;
} else {
    window.AppConfig = AppConfig;
}
