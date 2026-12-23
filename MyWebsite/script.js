// Лабораторная работа № 3. Введение в JavaScript

// Задание 1. Получение имени пользователя и приветствие.
const userName = prompt("Как вас зовут?");

if (userName !== null && userName.trim() !== "") {
    alert("Привет, " + userName.trim() + "!");
} else {
    alert("Здравствуйте!");
}

// Задание 2 и домашнее задание. Счётчик кликов.
let clickCount = 0;

const myButton = document.getElementById("myBtn");
const countText = document.getElementById("count");

// Проверяем, что нужные элементы есть на странице.
if (myButton !== null && countText !== null) {
    myButton.addEventListener("click", function () {
        clickCount += 1;
        countText.textContent = clickCount;
        console.log("Количество кликов: " + clickCount);
    });
}

// Проверка работы вывода в консоль.
console.log("Привет, мир!");
