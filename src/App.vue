<script setup>
import { onMounted, onUnmounted } from 'vue'
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import CapabilitiesSection from './components/sections/CapabilitiesSection.vue'
import TechStack from './components/sections/TechStack.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import { useLeafParallax } from './composables/useLeafParallax.ts'

const { init, destroy } = useLeafParallax()

onMounted(() => init())
onUnmounted(() => destroy())
</script>

<template>
  <canvas id="leaf-canvas" class="leaf-canvas" aria-hidden="true"></canvas>

  <!-- SVG Torn Paper Filter -->
  <svg style="position: absolute; width: 0; height: 0;" aria-hidden="true">
    <defs>
      <filter id="torn-filter-realistic">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>

  <TheHeader />
  
  <main class="page-wrapper">
    <div class="main-content">
      <HeroSection />
      <CapabilitiesSection />
      <TechStack />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  </main>

  <TheFooter />
</template>

<style>
.leaf-canvas {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100dvh;
  z-index: 0;
  pointer-events: none;
}
</style>
