<script setup lang="ts">
import ArrowIcon from './ArrowIcon.vue'
import { CV_URL } from '../data/projects'
import { useTheme } from '../composables/useTheme'

const { theme } = useTheme()
</script>

<template>
  <section id="top" class="hero container">
    <p class="hero__eyebrow">
      <span class="dot hero__dot" aria-hidden="true"></span>
      Développeur fullstack Vue.js / TypeScript
    </p>
    <h1 class="hero__title">
      <span v-if="theme.prompt" class="hero__prompt" aria-hidden="true">{{ theme.prompt }}</span
      >Adrien Cassar
    </h1>
    <p class="hero__intro">
      Développeur fullstack orienté frontend avec 7 ans d'expérience sur des applications métier web
      et mobile, dans la santé et la logistique. Référent technique front, je conçois des interfaces
      efficaces et maintenables en garantissant la qualité du code et l'expérience utilisateur.
    </p>
    <div class="hero__chips">
      <span class="chip">Bordeaux · hybride ou 100 % télétravail</span>
      <span class="chip">7 ans d'expérience</span>
      <span class="chip">Référent front · mentorat</span>
    </div>
    <div class="hero__actions">
      <a href="#projets" class="btn btn--primary">Voir mes projets</a>
      <a :href="CV_URL" target="_blank" rel="noopener" class="btn btn--secondary">
        Voir mon CV
        <ArrowIcon />
      </a>
      <a href="mailto:pro@adrien-cassar.fr" class="btn btn--ghost">Me contacter</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: 120px;
  padding-bottom: 120px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.hero__eyebrow {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--head);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--eyebrow);
  text-shadow: var(--eyebrow-shadow);
}

.hero__dot {
  width: 8px;
  height: 8px;
  background: var(--eyebrow);
  box-shadow: var(--bullet-shadow);
}

.hero__title {
  margin: 0;
  font-family: var(--head);
  font-size: clamp(52px, 10vw, 120px);
  font-weight: var(--h1-weight);
  line-height: 0.95;
  letter-spacing: var(--h1-spacing);
  text-transform: var(--h1-transform);
  color: var(--h1-color);
  text-shadow: var(--h1-shadow);
}

.hero__prompt {
  color: var(--eyebrow);
}

.hero__intro {
  margin: 0;
  max-width: 680px;
  font-size: 20px;
  line-height: 1.55;
  color: var(--soft);
}

.hero__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero__chips .chip {
  padding: 7px 14px;
  font-size: 14px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 10px;
}

@media (max-width: 640px) {
  .hero {
    padding-top: 72px;
    padding-bottom: 80px;
  }
  .hero__intro {
    font-size: 18px;
  }
  .hero__eyebrow {
    align-items: baseline;
    font-size: 12px;
    letter-spacing: 0.08em;
  }
  .hero__dot {
    transform: translateY(-1px);
  }
}
</style>
