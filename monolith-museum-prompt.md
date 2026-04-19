# MONOLITH MUSEUM — Digital Archive

Сделай полный рабочий сайт: 6 страниц, HTML/CSS/JS, всё линкуется между собой, работает offline. Один HTML-файл на страницу + общий CSS.

## Концепция

Цифровой музей, не магазин. Один объект в месяц. Без цен, без корзины. Чистая документация, исследование материала, созерцание. Посетитель -- гость музея, не покупатель.

## Стиль

Brutalism + anti-design. Референсы: Rick Owens official, Acne Studios lookbook, Helmut Lang archive, Tadao Ando архитектура.

### Палитра (строго)

- Фон: `#FFFFFF` основной, `#F8F9FA` альтернативный
- Текст: `#000000` основной, `#2A2A2A` вторичный
- Акцент: `#9C3A2B` rust-red, только на hover и ошибках, не злоупотреблять
- Линии/бордеры: `#E9ECEF`
- Мета-текст: `#6C757D`, `#ADB5BD`

Запрещено: градиенты, тени, border-radius (везде 0), эмодзи, скруглённые углы.

### Типографика

Заголовки: Arial Black, Impact, Helvetica Neue -- без сглаживания (`-webkit-font-smoothing: none`).
Моно (мета, ASCII, код): Courier New, IBM Plex Mono, Menlo.
Body: 18px, line-height 1.6. Заголовки H1: 64px, line-height 1.0.

### Сетка

Desktop: 1440px, 10 колонок, gutter 32px, margins 40px.
Mobile: 1 колонка, margins 20px, минимум 16px шрифт.
Базовый юнит: 8px. Секции: padding-top 120px, padding-bottom 160px.

## 6 страниц

### 1. index.html -- Главная

Текущий объект месяца. Две колонки асимметрично:
- Левая (col 2-5): текст. H1: "Object No. 3". Подзаголовок: "A study in porcelain and silence." Тело: описание объекта. CTA: "Witness Its Day" ведёт на stories.html
- Правая (col 7-10): 3D-модель (Three.js, .glb/.gltf). Фарфоровая кружка-лицо, белый матовый материал. Вращение мышью/пальцем. Fallback: статичная картинка если WebGL нет. ARIA-описание для скринридеров.

ASCII-силуэт объекта на фоне (opacity 0.1, #E9ECEF).

### 2. exhibitions.html -- Архив

Хронологический каталог всех объектов. Грид 3 колонки, gap 48px/64px.

Карточка: ч/б фото (grayscale 100%), "Object No. X", месяц моношрифтом, ASCII-иконка `[░]`.
На hover: фото становится цветным (transition 0.3s), появляется микро-описание материала, бордер 1px solid #E9ECEF.

Без цен, без кнопки "купить".

### 3. stories.html -- Один день объекта

Вертикальный скролл: 5-7 блоков, каждый -- момент дня. Две колонки:
- Левая (40%): время моношрифтом (`06:47`), микро-подпись курсивом ("First light. Cold porcelain meets warm skin."), имя+профессия
- Правая (60%): фото (документальный стиль, плёночное зерно)

Моменты:
1. `06:47` -- донышко кружки в руках, пар
2. `10:15` -- кружка на чертеже среди карандашей
3. `14:20` -- капля воды по "щеке"
4. `17:45` -- тень ручки на книжной полке
5. `21:03` -- кружка в раковине, чайный след на дне

### 4. manifesto.html -- Манифест

Одна центральная колонка 600-720px. Огромные пробелы.

5 секций, каждая: цитата (20px моно italic) + body (18px). Тонкая линия между секциями.

Цитаты:
- "We do not sell objects. We archive essences."
- "One object. One month. No variants."
- "The origin is the story."
- "An object is completed by its user."
- "We are curators of silence."

CTA внизу: "Explore the Archive" на exhibitions.html.

### 5. materials.html -- Исследование материала

Интерактивная схема трансформации: Clay -> Purification -> Forming -> Firing -> Glazing.

ASCII-схема вертикальная с узлами. Клик по узлу -- справа появляется панель с макро-фото, параметром и описанием.

Параметры узлов:
- Clay: "Kaolin, 70%", Limoges France
- Purification: "0.3mm sieve"
- Forming: "12 rotations", wheel + hand sculpting
- Firing: "1370 C", permanent chemical change
- Glazing: "Matte finish", immersion

Mobile: вертикальный аккордеон.

### 6. subscribe.html -- Подписка

Минимально. Центральная колонка.

"Receive one email per month." Поле email + кнопка "Subscribe" (текстовая ссылка с подчёркиванием, не кнопка). Сноска: "Unsubscribe at any time."

Состояние после отправки: "You are subscribed." + ссылка на текущий объект.

## Доступность (WCAG 2.2 AA, обязательно)

- Вся навигация с клавиатуры (Tab, Enter, Space)
- Фокус-индикаторы: 2px solid #000
- Alt-тексты на все изображения и ASCII-блоки
- Skip to main content (скрытая ссылка, видна по Tab)
- Семантический HTML: header, main, nav, section, footer, правильные заголовки
- ARIA-лейблы для иконок и ASCII
- Тоггл в футере: "Reduce Motion" -- отключает все анимации и 3D

## Тон текстов

Холодный, музейный, кураторский. Короткие предложения. Без восклицательных знаков. Без "we are excited". Вместо этого: "The archive acquires." Фактологично, иногда поэтично.

Для подписей: "First light. Cold porcelain meets warm skin." / "The ritual ends. A faint memory of leaves at the bottom."

## Взаимодействия

Разрешены: hover (цвет, бордер, grayscale transition 0.2s), клик (панель, форма), параллакс фото на stories.html (опционально).
Запрещены: автослайдеры, попапы, модалки (кроме панели материалов), сложные лоадеры, мигающие элементы.

Если `prefers-reduced-motion: reduce` -- отключить все анимации и 3D-ротацию.

## Техническое

- Standalone HTML/CSS/JS, работает offline
- System fonts (без загрузки внешних)
- Lazy load картинок ниже фолда
- 3D грузится асинхронно
- Three.js через CDN
- FCP < 1.5s
- Chrome, Firefox, Safari, мобильные

## Навигация (общая для всех страниц)

Sticky header. Минимальный: название "MONOLITH" слева, ссылки справа (Object, Archive, Stories, Materials, Manifesto, Subscribe). Моношрифт 14px. Нижнее подчёркивание на активной странице.

Footer: копирайт + accessibility toggles + "Reduce Motion" кнопка.
