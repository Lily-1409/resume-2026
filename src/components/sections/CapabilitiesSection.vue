<template>
  <section class="section" id="capabilities">
    <div class="section-label">что я умею ✦</div>
    <h2 class="section-title">Профессиональные навыки</h2>
    <p class="section-subtitle">Три направления, в которых я чувствую себя уверенно</p>
    <div class="cap-grid cap-grid--realistic-torn">
      <div v-for="cap in capabilities" :key="cap.title" class="cap-card cap-card--realistic-torn">
        <div class="cap-icon">
          <svg v-if="cap.title === 'Современный стек'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/></svg>
          <svg v-else-if="cap.title === 'Адаптивная вёрстка'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h3>{{ cap.title }}</h3>
        <p>{{ cap.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const capabilities = [
  {
    title: 'Современный стек',
    description: 'Nuxt 3, TypeScript, Vue 3 Composition API. Работаю с OpenAPI-контрактами и автогенерацией типов.'
  },
  {
    title: 'Адаптивная вёрстка',
    description: 'Pixel-perfect вёрстка по макетам Figma. Mobile-first подход, кроссбраузерная совместимость.'
  },
  {
    title: 'Командная работа',
    description: 'Опыт работы в Scrum-команде: Jira, merge requests, code review. Взаимодействие с дизайнерами.'
  }
]
</script>

<style scoped>
.cap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.cap-grid--realistic-torn {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  padding: 20px 0;
}

.cap-card {
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.3s ease;
  position: relative;
}

.cap-card--realistic-torn {
  background: transparent;
  padding: 36px 28px;
  border: none;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.cap-card--realistic-torn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--bg-card);
  filter: url(#torn-filter-realistic);
  z-index: -1;
  border-radius: 2px;
}

.cap-card--realistic-torn:nth-child(1) {
  transform: rotate(-2deg);
}

.cap-card--realistic-torn:nth-child(2) {
  transform: rotate(1.5deg) translateY(-8px);
}

.cap-card--realistic-torn:nth-child(3) {
  transform: rotate(-1deg) translateY(4px);
}

.cap-card--realistic-torn:hover {
  transform: rotate(0deg) translateY(-6px) scale(1.02);
}

.cap-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(196, 125, 90, 0.1);
  border: 1px solid rgba(196, 125, 90, 0.15);
  border-radius: 12px;
  margin-bottom: 18px;
  color: var(--accent);
}

.cap-icon svg {
  width: 22px;
  height: 22px;
}

.cap-card--realistic-torn .cap-icon {
  background: transparent;
  border: none;
}

.cap-card h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

.cap-card--realistic-torn h3 {
  font-family: 'Caveat', cursive;
  font-size: 24px;
  color: var(--accent);
}

.cap-card p {
  /* было: font-size: 14px; */
  font-size: 15px;
  color: var(--text-secondary);
  /* было: line-height: 1.7; */
  line-height: 1.6;
  font-weight: 400;
}

@media (max-width: 900px) {
  .cap-grid,
  .cap-grid--realistic-torn {
    grid-template-columns: 1fr;
  }
}
</style>
