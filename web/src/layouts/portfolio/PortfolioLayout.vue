<template>
  <div class="portfolio-layout">
    <div class="layout-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.portfolio-layout {
  min-width: 0;
  width: 100%;
  background: var(--page-bg);
  display: flex;
  justify-content: center;
  box-sizing: border-box;
  padding: 20px 20px 48px;
}

.layout-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 480px) {
  .portfolio-layout {
    padding: 10px 10px 32px;
  }
}

</style>
