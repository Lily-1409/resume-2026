<script setup>
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import TechStack from './components/sections/TechStack.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
</script>

<template>
  <TheHeader />
  
  <div class="page-wrapper">
    <div class="main-content">
      <HeroSection />
      <TechStack />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  </div>
  
  <TheFooter />
</template>

<style>
</style>
