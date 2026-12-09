<template>
  <section class="section" id="projects">
    <div class="section-label">портфолио ✿</div>
    <h2 class="section-title">Избранные проекты</h2>
    <p class="section-subtitle">Проекты, в которых я участвовала как frontend-разработчик</p>
    <div class="projects-grid">
      <ProjectCard
        v-for="project in projects"
        :key="project.title"
        :label="project.label"
        :tag="project.tag"
        :title="project.title"
        :description="project.description"
        :techs="project.techs"
        :link="project.link"
      />
    </div>
  </section>
</template>

<script setup>
import { projects } from '../../data/content.js'
import ProjectCard from '../ui/ProjectCard.vue'
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 900px) {
  .projects-grid { grid-template-columns: 1fr; }
}
</style>
