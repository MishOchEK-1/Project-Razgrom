# Project Razgrom

Кинематографичный одностраничный сайт в стиле underground/trailer эстетики.
Проект без БД и без сборщика: чистые `HTML/CSS/JS`.

## Текущий статус
- Реализована базовая структура лендинга: `Hero`, `Rules`, `About`, `Join`.
- В Hero добавлен staged entrance (`boot -> entering -> stage-2 -> revealed`).
- Есть ambient-слои фона, glitch-типографика и parallax на визуале.
- Добавлены фиксы стабильности: корректные размеры изображений, безопасный submit формы, оптимизации анимаций.

## Структура проекта
- `index.html` — вся разметка секций и контента.
- `styles/main.css` — визуал, сетки, анимации, responsive, motion fallback.
- `scripts/main.js` — логика entrance-сцены, parallax, glitch-пульсы, safety-handlers.
- `assets/images/` — изображения проекта.
- `.backpoints/` — локальные снапшоты/бэкапы.

## Быстрый старт
1. Открой `index.html` в браузере.
2. Для разработки можно использовать Live Server (VS Code), чтобы видеть изменения сразу.
3. Основные правки дизайна делай в `styles/main.css`.
4. Логику анимаций и тайминги правь в `scripts/main.js`.

## Важные места в коде
- Hero entrance state-классы на `body`: `is-hero-boot`, `is-hero-entering`, `is-hero-stage-2`, `is-hero-revealed`.
- Parallax привязан к `[data-parallax-root]`.
- Glitch таргетится по `[data-glitch]`.
- Форма Join размечена как `data-form="join-request"` и работает в demo-режиме без перезагрузки страницы.

## Доступность и производительность
- Для пользователей с `prefers-reduced-motion: reduce` тяжелые анимации отключаются.
- `requestAnimationFrame` у parallax останавливается в неактивной вкладке.
- Glitch-таймеры также ставятся на паузу при скрытии вкладки.

## Бэкапы
- Перед крупными изменениями создается снапшот в `.backpoints/`.
- Для отката можно взять соответствующую папку или `.zip` из `.backpoints/`.

## Дальнейшие улучшения (опционально)
1. Добавить полноценный `Hero 2.0 Stage 2`: reveal через `clip-path`, stagger по CTA и карточкам.
2. Сделать единый таймлайн анимаций через CSS variables для удобной настройки ритма.
3. Подключить легкий visual-regression чек (скриншоты ключевых секций).
