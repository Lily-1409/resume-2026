<template>
  <footer class="footer">
    <p>© {{ new Date().getFullYear() }} Лилия Аникина · сделано с теплотой 🍂</p>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  text-align: center;
  padding: 32px 0;
  border-top: 1px solid var(--border);
  margin-top: 40px;
}

.footer p {
  font-family: 'Caveat', cursive;
  font-size: 16px;
  color: var(--text-muted);
}
</style>
