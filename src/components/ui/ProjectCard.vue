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
        <span v-for="tech in techs" :key="tech" class="tech-pill">{{ tech }}</span>
      </div>
      <a v-if="link" :href="link" target="_blank" rel="noopener noreferrer" class="project-btn">
        Смотреть сайт →
      </a>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  tag: String,
  title: String,
  description: String,
  techs: Array,
  link: String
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
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 16px;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-pill {
  font-size: 12px;
  font-weight: 500;
  padding: 5px 12px;
  background: rgba(196, 125, 90, 0.08);
  border: 1px solid rgba(196, 125, 90, 0.15);
  border-radius: 20px;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.project-card:hover .tech-pill {
  border-color: rgba(196, 125, 90, 0.25);
  color: var(--text);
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
