// Данные для резюме

export const techStack = [
  {
    title: 'Языки и фреймворки',
    tags: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vue 3 (Composition API)', 'Vue 2', 'Nuxt 3', 'Nuxt 2']
  },
  {
    title: 'Вёрстка и стили',
    tags: ['SCSS', 'Stylus', 'CSS Modules', 'Pug', 'Twig', 'Адаптивная вёрстка']
  },
  {
    title: 'API и состояние',
    tags: ['Pinia', 'REST API', 'OpenAPI', 'Автогенерация типов', 'Chart.js']
  },
  {
    title: 'Сборка и инструменты',
    tags: ['Vite', 'Webpack', 'Gulp', 'Git', 'Figma', 'Jira', 'AI-ассистенты (Claude, Qwen)']
  }
]

export const projects = [
  {
    label: 'Conference Platform',
    tag: 'Медиа',
    title: 'Платформа конференций',
    description: 'Полнофункциональный сайт для управления конференциями: программа, спикеры, регистрация, личные кабинеты участников.',
    techs: ['Nuxt 3', 'TypeScript', 'OpenAPI']
  },
  {
    label: 'E-commerce',
    tag: 'E-commerce',
    title: 'Интернет-магазин milnali',
    description: 'E-commerce платформа с каталогом товаров, фильтрацией, корзиной, системой избранного и интеграцией с платёжными сервисами.',
    techs: ['Nuxt 2', 'Pug', 'Stylus'],
    link: 'https://milnali.ru/'
  },
  {
    label: 'Banking Cards',
    tag: 'Финтех',
    title: 'EasyCards',
    description: 'Корпоративный лендинг для разработки и продажи банковских карточных продуктов. Каталог с фильтрацией, модификациями и динамическим расчётом стоимости.',
    techs: ['Pug', 'SCSS', 'JavaScript', 'Gulp', 'Webpack'],
    link: 'https://easycrds.ru/'
  },
  {
    label: 'AI Product',
    tag: 'AI-продукт',
    title: 'Omori',
    description: 'Адаптивный лендинг для платформы бизнес-аналитики. Интерактивный слайдер, анимированный переключатель карточек, деплой на GitHub Pages.',
    techs: ['Twig', 'SCSS', 'JavaScript', 'Gulp', 'Webpack'],
    link: 'https://omori.ai/'
  },
  {
    label: 'Corporate Site',
    tag: 'Корпоративный',
    title: 'Лендинг Strikt',
    description: 'Масштабный многостраничный сайт на 80+ страниц с модульной компонентной архитектурой и автоматизированной сборкой.',
    techs: ['Gulp', 'Twig', 'SCSS'],
    link: 'https://strikt.ai/'
  },
  {
    label: 'API Integration',
    tag: 'Инфраструктура',
    title: 'API-интеграции',
    description: 'Интеграция с REST API через OpenAPI-контракты, автогенерация типов, работа с Django (DRF) backend.',
    techs: ['REST API', 'OpenAPI', 'TypeScript']
  }
]

export const experience = [
  {
    date: 'январь — декабрь 2026',
    company: 'Крупное медиа — сайт конференций',
    description: [
      'Вёрстка ключевых разделов с нуля по макетам (pixel-perfect, адаптив)',
      'Реализация динамической логики интерфейса: условный рендеринг блоков из API, сортировка данных (спикеры по флагам), динамическое меню',
      'Создание UI-компонентов (тарифы, спикеры, история выступлений) и доработка каталога (пагинация, URL-фильтры)',
      'Оптимизация: серверный кэш с TTL, расширение OpenAPI-типов'
    ]
  },
  {
    date: 'май — июль 2024',
    company: 'EasyCards — банковские карты',
    description: [
      'Разработка адаптивного лендинга: верстка на Pug/SCSS, JavaScript-интерактивность',
      'Каталог с фильтрами и модификациями, динамический расчёт стоимости',
      'Модальные формы заявок, валидация и отправка данных в Telegram',
      'Настройка сборки и разработки с помощью Gulp и Webpack'
    ]
  },
  {
    date: 'сентябрь 2023',
    company: 'Omori — AI-продукт для бизнес-аналитиков',
    description: [
      'Разработка адаптивного лендинга на Twig, SCSS и JavaScript',
      'Реализация интерактивного слайдера и анимированного переключателя карточек на нативном JavaScript',
      'Настройка сборки с помощью Gulp и Webpack, оптимизация ресурсов',
      'Деплой на GitHub Pages'
    ]
  },
  {
    date: 'февраль 2025 — декабрь 2025',
    company: 'milnali — интернет-магазин',
    description: [
      'UI и компоненты: разработка попапов (акции, подтверждение email), табов, страниц избранного и блога с динамическим рендерингом из API. Редизайн страницы товара (Swiper, выбор цветов/размеров), миграция шрифтов и цветовой схемы на CSS-переменные',
      'Логика и данные: разработка фильтров каталога (цена, размеры), рефакторинг фильтров на v-model',
      'Интеграции: подключение сервисов аналитики (daemon-collector)'
    ]
  },
  {
    date: '2021 — 2022',
    company: 'strikt-company-landing',
    description: [
      'Вёрстка: разработка лендингов (главная, pr-tech, ai-agents, RAG) по макетам Figma с адаптивом',
      'Интерактив: реализация анимаций (parallax, бесконечный тикер), слайдеров, табов, scroll-to-block',
      'Компонентный подход: вынос повторяющихся секций в переиспользуемые компоненты для ускорения разработки',
      'Интеграция форм: обеспечение полного цикла работы форм обратной связи (от валидации на клиенте до успешной отправки на сервер) и передача целей в Яндекс.Метрику',
      'SEO и оптимизация: внедрение микроразметки Schema.org, настройка OpenGraph, robots.txt, canonical; оптимизация изображений'
    ]
  }
]

export const contacts = [
  { type: 'email', value: 'your@email.com', icon: 'mail' },
  { type: 'telegram', value: 'Telegram', icon: 'telegram' },
  { type: 'github', value: 'GitHub', icon: 'github' }
]
