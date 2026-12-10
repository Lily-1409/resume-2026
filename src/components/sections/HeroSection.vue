<template>
  <section class="hero section" id="hero">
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
          <a href="#contact" class="btn-primary">Написать мне</a>
          <a href="#projects" class="btn-secondary">Смотреть проекты →</a>
        </div>
      </div>
      <div class="hero-portrait">
        <img :src="heroImage" alt="Лилия Аникина" class="hero-portrait-img" />
      </div>
    </div>
  </section>
</template>

<script setup>
import heroImage from '../../assets/hero-2.jpeg'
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

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 28px;
  background: var(--accent);
  color: #fff;
  font-family: 'Lora', serif;
  font-size: 15px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(196, 125, 90, 0.25);
}

.btn-primary:hover {
  background: var(--accent-warm);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(196, 125, 90, 0.3);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 28px;
  background: transparent;
  border: 1.5px solid var(--border-hover);
  color: var(--text);
  font-family: 'Lora', serif;
  font-size: 15px;
  font-weight: 600;
  border-radius: 28px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: rgba(139, 111, 78, 0.06);
  border-color: var(--trunk);
  transform: translateY(-2px);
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
}
</style>
