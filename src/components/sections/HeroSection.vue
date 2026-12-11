<template>
  <section id="hero" class="hero section">
    <div class="hero-inner">
      <div class="hero-content">
        <div class="hero-badge">
          <span class="dot"></span>
          Открыта к предложениям
        </div>
        <h1>
          Лилия<br>
          <span class="name-accent">Аникина</span>
        </h1>
        <h2 class="hero-subtitle">Frontend-разработчик</h2>
        <p class="hero-desc">
          Пишу на Vue и Nuxt, подключаю API, собираю интерфейсы. Люблю момент, когда из макета и набора компонентов получается что-то, что реально работает — с состояниями, адаптивом и данными, а не просто статичная картинка.
        </p>
        <div class="hero-buttons">
          <BaseButton href="#contact" variant="primary">Написать мне</BaseButton>
          <BaseButton href="#projects" variant="secondary">Смотреть проекты →</BaseButton>
        </div>
      </div>
      <div class="hero-portrait">
        <picture>
          <source :srcset="heroImageWebp" type="image/webp" />
          <img :src="heroImage" alt="Лилия Аникина" class="hero-portrait-img" />
        </picture>
      </div>
    </div>
  </section>
</template>

<script setup>
import heroImage from '../../assets/hero-2.jpeg'
import heroImageWebp from '../../assets/hero-2.webp'
import BaseButton from '../ui/BaseButton.vue'
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 64px;
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 60px;
  align-items: center;
  width: 100%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  background: rgba(156, 175, 136, 0.12);
  border: 1px solid rgba(156, 175, 136, 0.25);
  border-radius: 24px;
  font-family: 'Caveat', cursive;
  font-size: 22px;
  color: var(--leaf-dark);
  margin-bottom: 24px;
}

.hero-badge .dot {
  width: 8px;
  height: 8px;
  background: var(--leaf);
  border-radius: 50%;
  animation: pulse-soft 2.5s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(156, 175, 136, 0.4); }
  50% { opacity: 0.7; box-shadow: 0 0 0 6px rgba(156, 175, 136, 0); }
}

h1 {
  font-size: clamp(44px, 5.5vw, 68px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 20px;
}

.name-accent {
  color: var(--accent);
  position: relative;
}

.name-accent::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--accent-warm);
  border-radius: 2px;
  opacity: 0.4;
}

.hero-subtitle {
  font-family: 'Caveat', cursive;
  font-size: 26px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 16px;
}

.hero-desc {
  font-size: 17px;
  color: var(--text-secondary);
  max-width: 480px;
  line-height: 1.7;
  margin-bottom: 36px;
}

.hero-buttons {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.hero-portrait {
  width: 260px;
  height: 320px;
  border-radius: 32px;
  background: linear-gradient(145deg, rgba(196, 125, 90, 0.1), rgba(156, 175, 136, 0.08));
  border: 2px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 30px;
  filter: sepia(0.4) saturate(0.8);
}

@media (max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; gap: 40px; }
  .hero-portrait { width: 200px; height: 250px; margin: 0 auto; }
}

@media (max-width: 600px) {
  h1 { font-size: 36px; }
  .hero { padding-top: 80px; }
  .hero-badge { margin-top: 16px; }
}
</style>
