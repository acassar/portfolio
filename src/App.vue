<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection from './components/ContactSection.vue'
import { useTheme } from './composables/useTheme'

useTheme()
</script>

<template>
  <div class="page">
    <div class="glow glow--a" aria-hidden="true"></div>
    <div class="glow glow--b" aria-hidden="true"></div>
    <div class="glow glow--c" aria-hidden="true"></div>
    <div class="glow glow--d" aria-hidden="true"></div>
    <div class="scanlines" aria-hidden="true"></div>

    <div class="page__content">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProjectsSection />
      </main>
      <ContactSection />
    </div>
  </div>
</template>

<style scoped>
.page {
  position: relative;
  min-height: 100vh;
  /* « clip » coupe les halos qui dépassent sans créer de conteneur de défilement :
     avec « hidden », l'en-tête sticky ne collait plus et passait par-dessus le contenu
     après un clic sur une ancre. « hidden » reste en repli pour les vieux navigateurs. */
  overflow: hidden;
  overflow: clip;
}

.page__content {
  position: relative;
}

.glow {
  display: var(--blobs);
  position: absolute;
  border-radius: 50%;
  filter: blur(30px);
  pointer-events: none;
}

.glow--a {
  top: -220px;
  left: -160px;
  width: 620px;
  height: 620px;
  background: radial-gradient(circle, var(--blob-a) 0%, transparent 68%);
}

.glow--b {
  top: 260px;
  right: -200px;
  width: 680px;
  height: 680px;
  background: radial-gradient(circle, var(--blob-b) 0%, transparent 68%);
}

.glow--c {
  top: 1150px;
  left: 18%;
  width: 720px;
  height: 720px;
  background: radial-gradient(circle, var(--blob-c) 0%, transparent 68%);
}

.glow--d {
  bottom: -260px;
  right: 8%;
  width: 640px;
  height: 640px;
  background: radial-gradient(circle, var(--blob-d) 0%, transparent 68%);
}

.scanlines {
  display: var(--scan);
  position: absolute;
  inset: 0;
  z-index: 9;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 2px,
    rgba(0, 0, 0, 0.28) 3px
  );
}
</style>
