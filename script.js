/* ============================================================
   Лабораторная работа №7, Вариант 6 — JavaScript
   Отвечает за: мобильное меню, валидацию формы, год в подвале
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    /* ---------- 1. Мобильное меню (бургер) ---------- */
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('is-open');
            menuToggle.classList.toggle('is-active', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Закрыть меню' : 'Открыть меню'
            );
        });

        // Закрытие меню при клике по ссылке
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('is-open');
                menuToggle.classList.remove('