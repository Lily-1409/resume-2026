<template>
  <section class="section" id="experience">
    <div class="section-label">мой путь 🌱</div>
    <h2 class="section-title">Профессиональный опыт</h2>
    <div class="exp-list">
      <div v-for="job in experience" :key="job.company" class="exp-card">
        <div class="exp-date">{{ job.date }}</div>
        <div class="exp-content">
          <h3>{{ job.company.split(' · ')[0] }}</h3>
          <div v-if="job.company.split(' · ')[1]" class="exp-company">{{ job.company.split(' · ').slice(1).join(' · ') }}</div>
          <ul class="exp-desc">
            <li v-for="item in job.description" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { experience } from '../../data/content.js'
</script>

<style scoped>
.exp-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  position: relative;
  padding: 20px;
  background: transparent;
}

.exp-list::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--bg-card);
  filter: url(#torn-filter-realistic);
  z-index: -1;
  border-radius: 2px;
}

.exp-card {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 28px;
  padding: 20px 16px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  transition: all 0.3s ease;
  position: relative;
}

.exp-card:last-child {
  border-bottom: none;
}

.exp-card:hover {
  background: rgba(196, 125, 90, 0.04);
  border-radius: 8px;
}

.exp-date {
  font-family: 'Caveat', cursive;
  /* было: font-size: 17px; */
  font-size: 19px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--accent);
  padding: 6px 14px;
  background: rgba(196, 125, 90, 0.08);
  border: 1px solid rgba(196, 125, 90, 0.15);
  border-radius: var(--radius-sm);
  height: fit-content;
  text-align: center;
}

.exp-content h3 {
  font-size: 19px;
  font-weight: 600;
  margin-bottom: 4px;
}

.exp-company {
  font-family: 'Caveat', cursive;
  /* было: font-size: 16px; */
  font-size: 19px;
  line-height: 1.4;
  color: var(--accent);
  margin-bottom: 14px;
}

.exp-desc {
  /* было: font-size: 14px; */
  font-size: 15px;
  color: var(--text-secondary);
  /* было: line-height: 1.7; */
  line-height: 1.6;
  font-weight: 400;
}

.exp-desc li {
  position: relative;
  padding-left: 20px;
  margin-bottom: 6px;
  list-style: none;
}

.exp-desc li::before {
  content: '🍃';
  position: absolute;
  left: 0;
  font-size: 12px;
  opacity: 0.6;
}

@media (max-width: 900px) {
  .exp-card {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
