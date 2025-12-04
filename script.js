// Начальные значения
let clickCount = 0;
const maxClicks = 3;

// Находим нужные элементы на странице
const clickableWord = document.getElementById('clickableWord');
const counterElement = document.getElementById('counter');
const pawFillElement = document.getElementById('pawFill');
const finalMessageElement = document.getElementById('finalMessage');

// Что происходит при клике на слово
clickableWord.addEventListener('click', function() {
    // Увеличиваем счетчик, но не больше 3
    if (clickCount < maxClicks) {
        clickCount++;
        counterElement.textContent = clickCount;

        // Меняем высоту заполнения лапки (0%, 33%, 66%, 100%)
        pawFillElement.style.height = `${(clickCount / maxClicks) * 100}%`;

        // После третьего клика
        if (clickCount === maxClicks) {
            clickableWord.textContent = "МАВ!";
            clickableWord.style.color = "#2ecc71";
            clickableWord.style.textShadow = "3px 3px 0 #d4f7df";

            // Показываем финальное сообщение
            finalMessageElement.textContent = "Люблю!";
            finalMessageElement.style.opacity = "1";
        }
    }
});