<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { useRoute } from 'vue-router'
import SiteFooter from './components/common/SiteFooter.vue'

const showScrollCue = ref(false)
const route = useRoute()
const isImmersive = computed(() => {
  const path = route.path
  return path.startsWith('/admin') || path.startsWith('/album') || path.startsWith('/a/')
})

const getScrollMetrics = () => ({
  top: window.scrollY,
  viewport: window.innerHeight,
  height: document.documentElement.scrollHeight
})

const updateScrollCue = () => {
  if (window.innerWidth > 768) {
    showScrollCue.value = false
    return
  }

  const { top, viewport, height } = getScrollMetrics()
  showScrollCue.value = height > viewport + 48 && top + viewport < height - 48
}

const scrollForward = () => {
  window.scrollBy({ top: Math.round(window.innerHeight * 0.72), behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollCue, true)
  window.addEventListener('resize', updateScrollCue)
  document.addEventListener('load', updateScrollCue, true)
  requestAnimationFrame(updateScrollCue)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollCue, true)
  window.removeEventListener('resize', updateScrollCue)
  document.removeEventListener('load', updateScrollCue, true)
})

watch(() => route.fullPath, async () => {
  showScrollCue.value = false
  await nextTick()
  requestAnimationFrame(updateScrollCue)
})
</script>

<template>
  <div class="app">
    <main class="site-page" :class="{ 'site-page--admin': isImmersive }">
      <router-view />
    </main>
    <SiteFooter v-if="!isImmersive" />
    <button
      v-show="showScrollCue && !isImmersive"
      class="global-scroll-cue"
      type="button"
      aria-label="Rolar para o próximo conteúdo"
      @click="scrollForward"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m6.5 9 5.5 5.5L17.5 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100vh;
}

.site-page {
  flex: 1 0 auto;
  min-height: 0;
}

.global-scroll-cue { display: none; }

@media (max-width: 768px) {
  .global-scroll-cue {
    position: fixed;
    right: 50%;
    bottom: calc(18px + env(safe-area-inset-bottom));
    z-index: 10004;
    display: grid;
    width: 34px;
    height: 34px;
    padding: 0;
    place-items: center;
    color: var(--primary);
    background: color-mix(in srgb, var(--surface) 92%, transparent);
    border: 1px solid var(--border);
    border-radius: 50%;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.14);
    cursor: pointer;
    transform: translateX(50%);
    backdrop-filter: blur(10px);
  }

  .global-scroll-cue svg { width: 22px; height: 22px; }
  .global-scroll-cue:focus-visible { outline: 2px solid var(--primary); outline-offset: 3px; }
}

@media (max-width: 768px) and (prefers-reduced-motion: no-preference) {
  .global-scroll-cue { animation: global-scroll-cue 1.35s ease-in-out infinite; }

  @keyframes global-scroll-cue {
    0%, 100% { opacity: 0.4; transform: translate(50%, -2px); }
    50% { opacity: 1; transform: translate(50%, 3px); }
  }
}
</style>
