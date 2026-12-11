<template>
  <div class="project-card">
    <div class="project-image">
      <span class="project-image-label">{{ label }}</span>
    </div>
    <div class="project-content">
      <div class="project-tag">{{ tag }}</div>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <div class="project-tech">
        <BaseTag v-for="tech in techs" :key="tech">{{ tech }}</BaseTag>
      </div>
      <a v-if="link" :href="link" target="_blank" rel="noopener noreferrer" class="project-btn">
        Смотреть сайт →
      </a>
    </div>
  </div>
</template>

<script setup>
import BaseTag from './BaseTag.vue'

defineProps({
  label: { type: String, required: true },
  tag: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  techs: { type: Array, required: true },
  link: { type: String, default: undefined }
})
</script>

<style scoped>
.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: all 0.3s ease;
}

.project-card:hover {
  border-color: var(--border-hover);
  transform: translateY(-3px);
  box-shadow: 0 12px 36px var(--shadow);
}

.project-image {
  width: 100%;
  height: 160px;
  background: linear-gradient(135deg, rgba(196, 125, 90, 0.08), rgba(156, 175, 136, 0.06));
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.project-image-label {
  font-family: 'Caveat', cursive;
  font-size: 22px;
  color: var(--text-secondary);
  opacity: 0.9;
}

.project-image::after {
  content: '🌿';
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 16px;
  opacity: 0.3;
}

.project-content {
  padding: 22px;
}

.project-tag {
  font-family: 'Caveat', cursive;
  font-size: 22px;
  color: var(--accent);
  margin-bottom: 8px;
}

h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
}

p {
  /* было: font-size: 14px; */
  font-size: 15px;
  color: var(--text-secondary);
  /* было: line-height: 1.7; */
  line-height: 1.6;
  font-weight: 400;
  margin-bottom: 16px;
  max-width: 60ch;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-btn {
  display: inline-block;
  margin-top: 14px;
  padding: 8px 20px;
  background: transparent;
  border: 1.5px solid var(--accent);
  color: var(--accent);
  font-family: 'Lora', serif;
  font-size: 13px;
  font-weight: 600;
  border-radius: 20px;
  text-decoration: none;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.project-btn:hover {
  background-color: var(--accent);
  color: #fff;
}
</style>
