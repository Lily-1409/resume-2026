<template>
  <nav class="nav">
    <div class="nav-inner">
      <a href="#hero" class="nav-logo">Лилия ✿</a>
      <div class="nav-links">
        <a href="#hero" class="nav-link">Главная</a>
        <a href="#tech-stack" class="nav-link">Навыки</a>
        <a href="#projects" class="nav-link">Проекты</a>
        <a href="#experience" class="nav-link">Опыт</a>
        <a href="#contact" class="nav-link">Контакты</a>
        <a :href="baseUrl + 'anikina-liliya.pdf'" download class="nav-download">Скачать резюме</a>
      </div>
      <button
        ref="burgerBtn"
        class="nav-burger"
        :class="{ open: menuOpen }"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
        aria-controls="mobile-menu"
        aria-haspopup="true"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <Transition name="menu-fade">
      <div
        v-if="menuOpen"
        id="mobile-menu"
        ref="mobileMenu"
        class="nav-mobile-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Навигация"
        @click.self="closeMenu"
        @keydown.escape="closeMenu"
      >
        <div class="nav-mobile">
          <div class="nav-mobile-links">
            <a ref="firstLink" href="#hero" class="nav-mobile-link" @click="closeMenu">Главная</a>
            <a href="#tech-stack" class="nav-mobile-link" @click="closeMenu">Навыки</a>
            <a href="#projects" class="nav-mobile-link" @click="closeMenu">Проекты</a>
            <a href="#experience" class="nav-mobile-link" @click="closeMenu">Опыт</a>
            <a href="#contact" class="nav-mobile-link" @click="closeMenu">Контакты</a>
          </div>
          <a ref="lastLink" :href="baseUrl + 'anikina-liliya.pdf'" download class="nav-mobile-download" @click="closeMenu">Скачать резюме</a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const baseUrl = import.meta.env.BASE_URL
const menuOpen = ref(false)
const burgerBtn = ref(null)
const mobileMenu = ref(null)
const firstLink = ref(null)
const lastLink = ref(null)

const DESKTOP_BP = 600

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

function lockScroll() {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`
  }
  document.documentElement.style.overflowX = 'hidden'
}

function unlockScroll() {
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
  document.documentElement.style.overflowX = ''
}

watch(menuOpen, async (open) => {
  if (open) {
    lockScroll()
    await nextTick()
    firstLink.value?.focus()
  } else {
    unlockScroll()
    burgerBtn.value?.focus()
  }
})

function onKeydown(e) {
  if (!menuOpen.value) return

  if (e.key === 'Escape') {
    closeMenu()
    return
  }

  if (e.key === 'Tab') {
    const focusable = mobileMenu.value?.querySelectorAll('a[href]')
    if (!focusable || focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

function onResize() {
  if (window.innerWidth > DESKTOP_BP && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  unlockScroll()
})
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  background: rgba(245, 239, 230, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 48px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  font-family: 'Caveat', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--trunk);
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  font-family: 'Lora', serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 8px 18px;
  border-radius: 24px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: var(--text);
  background: rgba(139, 111, 78, 0.08);
}

.nav-link.active {
  color: var(--text);
  background: rgba(196, 125, 90, 0.12);
  border: 1px solid rgba(196, 125, 90, 0.2);
}

.nav-download {
  font-family: 'Lora', serif;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  padding: 8px 20px;
  border-radius: 24px;
  background: var(--accent);
  transition: all 0.3s ease;
  margin-left: 8px;
}

.nav-download:hover {
  background: var(--accent-hover, rgba(196, 125, 90, 1));
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(196, 125, 90, 0.3);
}

.nav-burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  min-width: 44px;
  min-height: 44px;
  padding: 10px;
  background: none;
  border: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.nav-burger:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 8px;
}

.nav-burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.25s ease, opacity 0.25s ease;
  transform-origin: center;
  will-change: transform, opacity;
  pointer-events: none;
}

.nav-burger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.nav-burger.open span:nth-child(2) {
  opacity: 0;
}

.nav-burger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.nav-mobile-overlay {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  height: calc(100dvh - 64px);
  background: rgba(0, 0, 0, 0.3);
  z-index: 99;
  overscroll-behavior: contain;
}

.nav-mobile {
  background: rgba(245, 239, 230, 0.97);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  transform: translateY(0);
  will-change: transform, opacity;
  max-height: 100%;
}

.nav-mobile-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.nav-mobile-link {
  font-family: 'Lora', serif;
  font-size: 16px;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 12px 16px;
  min-height: 44px;
  display: flex;
  align-items: center;
  border-radius: 12px;
  transition: background 0.2s ease;
}

.nav-mobile-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  border-radius: 12px;
}

.nav-mobile-link:active {
  background: rgba(139, 111, 78, 0.08);
}

.nav-mobile-download {
  font-family: 'Lora', serif;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  padding: 12px 16px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--accent);
  text-align: center;
  margin-top: 8px;
  transition: background 0.2s ease;
}

.nav-mobile-download:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}

.nav-mobile-download:active {
  background: var(--accent-hover, rgba(196, 125, 90, 1));
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.25s ease;
}

.menu-fade-enter-active .nav-mobile {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.menu-fade-leave-active .nav-mobile {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.menu-fade-enter-from {
  opacity: 0;
}

.menu-fade-enter-from .nav-mobile {
  transform: translateY(-12px);
  opacity: 0;
}

.menu-fade-leave-to {
  opacity: 0;
}

.menu-fade-leave-to .nav-mobile {
  transform: translateY(-12px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .nav-burger span {
    transition: none;
  }

  .menu-fade-enter-active,
  .menu-fade-leave-active,
  .menu-fade-enter-active .nav-mobile,
  .menu-fade-leave-active .nav-mobile {
    transition: none;
  }
}

@media (max-width: 600px) {
  .nav-links { display: none; }
  .nav-inner { padding: 0 20px; }
  .nav-burger { display: flex; }
}
</style>
