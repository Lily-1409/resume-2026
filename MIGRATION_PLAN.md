# План миграции page6.html в Vue 3 + vite-ssg

## 1. Стили

**Глобальные стили** → `src/styles/main.scss`
- CSS-переменные (`:root`)
- Сброс (`*`, `html`, `body`)
- Типографика (`h1, h2, h3`, `.handwritten`)
- Базовые классы секций (`.section`, `.section-label`, `.section-title`)
- Текстура бумаги (`body::before`, `body::after`)

**Стили компонентов** → в каждом `.vue` файле в `<style scoped>`
- Навигация → `TheHeader.vue`
- Hero → `HeroSection.vue`
- Карточки проектов → `ProjectCard.vue`
- И т.д.

**Удалить:** `src/style.css` (дефолтный от Vite)

---

## 2. Компоненты layout

| Компонент | Что содержит |
|-----------|--------------|
| `TheHeader.vue` | `<nav>` с логотипом и ссылками |
| `TheFooter.vue` | `<footer>` с копирайтом |

---

## 3. Компоненты sections

| Компонент | Что содержит |
|-----------|--------------|
| `HeroSection.vue` | Badge, имя, описание, кнопки, портрет |
| `TechStack.vue` | Сетка 2x4 с категориями технологий (из `content.js`) |
| `ProjectsSection.vue` | Заголовок + grid из `ProjectCard` |
| `ExperienceSection.vue` | Заголовок + список карточек опыта |
| `ContactSection.vue` | Блок с контактами |

---

## 4. UI компоненты (переиспользуемые)

| Компонент | Где используется |
|-----------|------------------|
| `ProjectCard.vue` | `ProjectsSection` — 4 карточки проектов |
| `BaseButton.vue` | `HeroSection` — "Написать мне", "Смотреть проекты" |
| `BaseTag.vue` | `ProjectCard`, `TechStack` — теги технологий |

**Дополнительно создать:**
- `ExpCard.vue` — карточка опыта (дата + описание)
- `TechCategory.vue` — категория стека (заголовок + теги)

---

## 5. Данные

`src/data/content.js` — уже создан, содержит:
- `techStack` — 4 категории
- `projects` — 4 проекта
- `experience` — 3 места работы
- `contacts` — email, telegram, github

---

## 6. App.vue — сборка

```vue
<template>
  <TheHeader />
  <main>
    <HeroSection />
    <TechStack />
    <ProjectsSection />
    <ExperienceSection />
    <ContactSection />
  </main>
  <TheFooter />
</template>
```

---

## 7. Порядок реализации

1. ✅ Перенести глобальные стили в `main.scss`
2. ✅ Подключить шрифты (Google Fonts) в `index.html`
3. ✅ Собрать `App.vue` с layout-компонентами
4. ✅ Наполнить `HeroSection` (самый простой)
5. ✅ Наполнить `TechStack` (данные из `content.js`)
6. ✅ Наполнить `ProjectsSection` + `ProjectCard`
7. ✅ Наполнить `ExperienceSection` + `ExpCard`
8. ✅ Наполнить `ContactSection`
9. ⬜ Добавить canvas с листьями (параллакс) — в `App.vue` или отдельный компонент
10. ✅ Распределить стили по компонентам (scoped)

---

## 8. Дополнительные задачи

- Удалить `src/components/HelloWorld.vue`
- Удалить `src/style.css`
- Настроить vite-ssg для SSR
- Добавить meta-теги для SEO
