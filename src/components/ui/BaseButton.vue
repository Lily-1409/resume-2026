<template>
  <component :is="href ? 'a' : 'button'" class="base-button" :class="variant" :href="href">
    <slot></slot>
  </component>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary'
  },
  href: {
    type: String,
    default: undefined
  }
})
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 28px;
  font-family: 'Lora', serif;
  font-size: 15px;
  font-weight: 600;
  border-radius: 28px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.base-button.primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 4px 16px rgba(196, 125, 90, 0.25);
}

.base-button.primary:hover {
  background: var(--accent-warm);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(196, 125, 90, 0.3);
}

.base-button.secondary {
  background: transparent;
  border: 1.5px solid var(--border-hover);
  color: var(--text);
}

.base-button.secondary:hover {
  background: rgba(139, 111, 78, 0.06);
  border-color: var(--trunk);
  transform: translateY(-2px);
}
</style>
