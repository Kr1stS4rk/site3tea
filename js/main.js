const menuBtn = document.querySelector(".menu__btn");
const menuClose = document.querySelector(".menu__close");
const menuList = document.querySelector(".menu__list");
const menuShadow=document.querySelector(".menu--close");
document.addEventListener("DOMContentLoaded", () => {
  menuList.classList.remove("menu__list--open"); // Убираем класс, если он есть
  menuShadow.classList.remove("menu--open");
});

// Открытие меню по клику на menuBtn
menuBtn.addEventListener("click", () => {
  menuList.classList.toggle("menu__list--open"); // Добавляем или удаляем класс
  menuShadow.classList.toggle("menu--open");
});

// Закрытие меню по клику на menuClose
menuClose.addEventListener("click", () => {
  menuList.classList.remove("menu__list--open"); // Убираем класс
  menuShadow.classList.remove("menu--open");
});