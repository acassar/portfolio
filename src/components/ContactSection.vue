<script setup lang="ts">
import { CONTACTS, CV_URL } from '../data/projects'
</script>

<template>
  <footer id="contact" class="contact container">
    <div class="contact__card surface">
      <div class="contact__heading">
        <p class="section-label">02 · Contact</p>
        <h2 class="section-title contact__title">Un projet, un poste ?<br />Parlons-en.</h2>
      </div>
      <div class="contact__grid">
        <a
          v-for="contact in CONTACTS"
          :key="contact.label"
          :href="contact.href"
          :target="contact.external ? '_blank' : undefined"
          :rel="contact.external ? 'noopener' : undefined"
          class="contact__item"
        >
          <span class="contact__label">{{ contact.label }}</span>
          <span class="contact__value">{{ contact.value }}</span>
        </a>
      </div>
    </div>
    <p class="contact__footer">
      Adrien Cassar · Bordeaux ·
      <a :href="CV_URL" target="_blank" rel="noopener">CV complet</a>
    </p>
  </footer>
</template>

<style scoped>
.contact {
  padding-top: 40px;
  padding-bottom: 56px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.contact__card {
  padding: 48px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.contact__heading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact__title {
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.05;
  text-shadow: var(--contact-shadow);
}

.contact__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.contact__item {
  padding: 20px;
  border-radius: var(--inner-radius);
  background: var(--inner-bg);
  border: var(--inner-border);
  color: var(--text);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact__label {
  font-size: 13px;
  color: var(--muted);
}

.contact__value {
  font-weight: 600;
}

.contact__footer {
  margin: 0;
  text-align: center;
  font-size: 14px;
  color: var(--muted);
}

.contact__footer a {
  color: var(--link);
}

@media (max-width: 640px) {
  .contact__card {
    padding: 28px 22px;
  }
}
</style>
