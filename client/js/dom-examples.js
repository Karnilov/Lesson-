/**
 * client/js/dom-examples.js
 * ------------------------------------------------------------------
 * Учебная подборка примеров работы с DOM API.
 *
 * Переписано из исходного HTMl/JS.js: код был свален в один файл без
 * структуры и содержал ошибки (опечатка `console:log` вместо
 * `console.log`, вызов несуществующего метода `getElementsByTag`,
 * повторное объявление `const paramElements`). Здесь код разбит на
 * именованные функции по смыслу, ошибки исправлены.
 *
 * Использует общие настройки из common/config.js (window.AppConfig).
 */

(function () {
    'use strict';

    const config = window.AppConfig || {};

    /**
     * 1. Базовые операции с одним элементом: стили, атрибуты, классы,
     *    текстовое и HTML содержимое, соседние/родительские узлы.
     */
    function demoSingleElement() {
        const element = document.getElementById(config.targetElementId || 'myElement');
        if (!element) {
            console.warn('Элемент #myElement не найден на странице.');
            return;
        }

        // Изменяем стиль элемента
        element.style.color = 'red';
        element.style.fontSize = '20px';

        // Получаем значение атрибута
        const attributeValue = element.getAttribute('class');
        console.log(`Значение атрибута 'class': ${attributeValue}`);

        // Работа с классами
        element.classList.add(config.newClassName || 'new-class');
        element.classList.remove(config.oldClassName || 'old-class');

        if (element.classList.contains('some-class')) {
            console.log('Элемент содержит класс some-class.');
        } else {
            console.log('Элемент не содержит класс some-class.');
        }

        // Навигация по DOM относительно элемента
        console.log('Родительский элемент:', element.parentNode);
        console.log('Следующий элемент:', element.nextElementSibling);
        console.log('Предыдущий элемент:', element.previousElementSibling);
        console.log('Дочерние узлы:', element.childNodes);

        // Текстовое содержимое
        console.log('Текстовое содержимое:', element.textContent);
        element.textContent = 'Новый текст';
        console.log('Текстовое содержимое после изменения:', element.textContent);

        // HTML содержимое
        console.log('HTML содержимое:', element.innerHTML);
        element.innerHTML = '<span style="color: green;">Измененный текст</span>';
        console.log('HTML содержимое после изменения:', element.innerHTML);
    }

    /**
     * 2. Поиск элементов по классу и CSS-селекторам.
     */
    function demoSearchByClassAndSelector() {
        console.log('Все элементы с классом some-class (querySelectorAll):',
            document.querySelectorAll('.some-class'));

        console.log('Первый элемент с классом some-class (querySelector):',
            document.querySelector('.some-class'));

        console.log('Все элементы с классом some-class (getElementsByClassName):',
            document.getElementsByClassName('some-class'));

        console.log('Первый элемент с классом some-class (getElementsByClassName[0]):',
            document.getElementsByClassName('some-class')[0]);

        console.log('Элемент по составному CSS-селектору (.some-class.some-child):',
            document.querySelector('.some-class.some-child'));

        console.log('Элементы по составному CSS-селектору (.some-class > .some-child):',
            document.querySelectorAll('.some-class > .some-child'));
    }

    /**
     * 3. Поиск по имени тега / атрибуту name.
     */
    function demoSearchByTagAndName() {
        console.log('Все <div>:', document.getElementsByTagName('div'));

        console.log('Первая <a>:', document.getElementsByTagName('a')[0]);
        console.log('Все <a>:', document.getElementsByTagName('a'));

        console.log('Первый элемент с name="username":',
            document.getElementsByName('username')[0]);
        console.log('Все элементы с name="username":',
            document.getElementsByName('username'));
    }

    /**
     * 4. Элементы форм: input, select, textarea, button и т.д.
     */
    function demoFormElements() {
        console.log('Все <input>:', document.getElementsByTagName('input'));

        const firstForm = document.forms[0];
        if (firstForm) {
            console.log('Элементы первой формы:', firstForm.elements);
        } else {
            console.log('На странице нет форм (document.forms пуст).');
        }

        console.log('Все <label>:', document.getElementsByTagName('label'));
        console.log('Все <option>:', document.getElementsByTagName('option'));
        console.log('Все <select>:', document.getElementsByTagName('select'));
        console.log('Все <textarea>:', document.getElementsByTagName('textarea'));
        console.log('Все <button>:', document.getElementsByTagName('button'));
        console.log('Все <fieldset>:', document.getElementsByTagName('fieldset'));
        console.log('Все <legend>:', document.getElementsByTagName('legend'));
        console.log('Все <datalist>:', document.getElementsByTagName('datalist'));
        console.log('Все <optgroup>:', document.getElementsByTagName('optgroup'));
        console.log('Все <output>:', document.getElementsByTagName('output'));
        console.log('Все <progress>:', document.getElementsByTagName('progress'));
        console.log('Все <meter>:', document.getElementsByTagName('meter'));
    }

    /**
     * 5. Медиа- и встраиваемые элементы (audio, video, canvas, iframe и т.д.).
     */
    function demoMediaAndEmbeddedElements() {
        console.log('Все <command> (устаревший тег):', document.getElementsByTagName('command'));
        console.log('Все <details>:', document.getElementsByTagName('details'));
        console.log('Все <summary>:', document.getElementsByTagName('summary'));
        console.log('Все <mark>:', document.getElementsByTagName('mark'));
        console.log('Все <area>:', document.getElementsByTagName('area'));
        console.log('Все <param>:', document.getElementsByTagName('param'));
        console.log('Все <source>:', document.getElementsByTagName('source'));
        console.log('Все <track>:', document.getElementsByTagName('track'));
        console.log('Все <canvas>:', document.getElementsByTagName('canvas'));
        console.log('Все <embed>:', document.getElementsByTagName('embed'));
        console.log('Все <object>:', document.getElementsByTagName('object'));
        console.log('Все <audio>:', document.getElementsByTagName('audio'));
        console.log('Все <video>:', document.getElementsByTagName('video'));
        console.log('Все <picture>:', document.getElementsByTagName('picture'));
        console.log('Все <code>:', document.getElementsByTagName('code'));
        console.log('Все <q> (цитаты):', document.getElementsByTagName('q'));
        console.log('Все <time>:', document.getElementsByTagName('time'));
        console.log('Все <map>:', document.getElementsByTagName('map'));
        console.log('Все <frame> (устаревший тег):', document.getElementsByTagName('frame'));
        console.log('Все <iframe>:', document.getElementsByTagName('iframe'));
        console.log('Все <figcaption>:', document.getElementsByTagName('figcaption'));
        console.log('Все <figure>:', document.getElementsByTagName('figure'));
        console.log('Все <applet> (устаревший тег):', document.getElementsByTagName('applet'));
    }

    /**
     * 6. Табличные элементы.
     */
    function demoTableElements() {
        console.log('Все <caption>:', document.getElementsByTagName('caption'));
        console.log('Все <marquee> (устаревший тег):', document.getElementsByTagName('marquee'));
        console.log('Все <table>:', document.getElementsByTagName('table'));
        console.log('Все <tfoot>:', document.getElementsByTagName('tfoot'));
        console.log('Все <thead>:', document.getElementsByTagName('thead'));
        console.log('Все <tbody>:', document.getElementsByTagName('tbody'));
        console.log('Все <tr>:', document.getElementsByTagName('tr'));
        console.log('Все <td>:', document.getElementsByTagName('td'));
    }

    /**
     * Точка входа: запускаем все демонстрации после загрузки DOM.
     */
    function init() {
        demoSingleElement();
        demoSearchByClassAndSelector();
        demoSearchByTagAndName();
        demoFormElements();
        demoMediaAndEmbeddedElements();
        demoTableElements();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
