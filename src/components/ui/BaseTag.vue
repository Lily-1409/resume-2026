<template>
  <span class="tech-pill">
    <slot></slot>
  </span>
</template>

<script setup>
</script>

<style scoped>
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
</style>
