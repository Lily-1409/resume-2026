<template>
  <nav class="nav">
    <div class="nav-inner">
      <a href="#hero" class="nav-logo">Лилия ✿</a>
      <div class="nav-links">
        <a href="#hero" class="nav-link">Главная</a>
        <a href="#tech-stack" class="nav-link">Навыки</a>
        <a href="#projects" class="nav-link">Проекты</a>
        <a href="#experience" class="nav-link">Опыт</a>
        <a href="#contact" class="nav-link">Контакты</a>
        <a :href="baseUrl + 'anikina-liliya.pdf'" download class="nav-download">Скачать резюме</a>
      </div>
    </div>
  </nav>
</template>

<script setup>
const baseUrl = import.meta.env.BASE_URL
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  background: rgba(245, 239, 230, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 48px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  font-family: 'Caveat', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--trunk);
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  font-family: 'Lora', serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 8px 18px;
  border-radius: 24px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: var(--text);
  background: rgba(139, 111, 78, 0.08);
}

.nav-link.active {
  color: var(--text);
  background: rgba(196, 125, 90, 0.12);
  border: 1px solid rgba(196, 125, 90, 0.2);
}

.nav-download {
  font-family: 'Lora', serif;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  padding: 8px 20px;
  border-radius: 24px;
  background: var(--accent);
  transition: all 0.3s ease;
  margin-left: 8px;
}

.nav-download:hover {
  background: var(--accent-hover, rgba(196, 125, 90, 1));
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(196, 125, 90, 0.3);
}

@media (max-width: 600px) {
  .nav-links { display: none; }
  .nav-inner { padding: 0 20px; }
}
</style>
