<template>
  <section class="section" id="tech-stack">
    <div class="section-label">технологии ✿</div>
    <h2 class="section-title">Стек технологий</h2>
    <p class="section-subtitle">Инструменты и технологии, с которыми работаю</p>
    <div class="tech-grid">
      <div v-for="category in techStack" :key="category.title" class="tech-category">
        <h3 class="tech-category-title">{{ category.title }}</h3>
        <div class="tech-tags">
          <span v-for="tag in category.tags" :key="tag" class="tech-tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { techStack } from '../../data/content.js'
</script>

<style scoped>
.tech-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.tech-category {
  padding: 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.3s ease;
}

.tech-category:hover {
  border-color: var(--border-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px var(--shadow);
}

.tech-category-title {
  font-family: 'Caveat', cursive;
  font-size: 20px;
  color: var(--accent);
  margin-bottom: 12px;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-tag {
  /* было: font-size: 13px; */
  font-size: 14px;
  font-weight: 500;
  /* было: padding: 5px 12px; */
  padding: 6px 14px;
  background: rgba(196, 125, 90, 0.08);
  border: 1px solid rgba(196, 125, 90, 0.15);
  border-radius: 16px;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.tech-category:hover .tech-tag {
  border-color: rgba(196, 125, 90, 0.25);
  color: var(--text);
}

@media (max-width: 900px) {
  .tech-grid { grid-template-columns: 1fr; }
}
</style>
