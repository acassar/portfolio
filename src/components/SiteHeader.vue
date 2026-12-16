<script setup lang="ts">
import ThemeMenu from './ThemeMenu.vue'
import { CV_URL } from '../data/projects'
</script>

<template>
  <header class="header">
    <a href="#top" class="header__brand">
      <span class="header__logo">AC</span>
      <span class="header__name">Adrien Cassar</span>
    </a>
    <div class="header__actions">
      <nav aria-label="Sections" class="header__nav">
        <a href="#projets" class="header__link">Projets</a>
        <a :href="CV_URL" target="_blank" rel="noopener" class="header__link">CV ↗</a>
        <a href="#contact" class="header__contact">Contact</a>
      </nav>
      <ThemeMenu />
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 16px;
  z-index: 10;
  width: calc(100% - 32px);
  max-width: 1120px;
  margin: 16px auto 0;
  padding: 10px 12px 10px 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  border-radius: var(--header-radius);
  background: var(--header-bg);
  border: var(--border);
  backdrop-filter: var(--blur-sm);
  -webkit-backdrop-filter: var(--blur-sm);
  box-shadow: var(--header-shadow);
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
}

.header__logo {
  width: 38px;
  height: 38px;
  border-radius: var(--btn-radius);
  border: var(--logo-border);
  background: var(--logo-bg);
  color: var(--logo-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--head);
  font-weight: 700;
  font-size: 14px;
  box-shadow: var(--logo-shadow);
}

.header__name {
  font-family: var(--head);
  font-weight: 600;
  font-size: 17px;
}

.header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.header__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.header__link {
  padding: 10px 14px;
  text-decoration: none;
  color: var(--text);
  font-weight: 500;
}

.header__contact {
  padding: 10px 16px;
  border-radius: var(--btn-radius);
  text-decoration: none;
  color: var(--on-primary);
  background: var(--primary);
  border: var(--primary-border);
  font-weight: 600;
  box-shadow: var(--primary-shadow);
}

/* Mobile : une seule ligne compacte (logo, liens, bouton thème en icône) */
@media (max-width: 640px) {
  .header {
    top: 10px;
    width: calc(100% - 20px);
    margin-top: 10px;
    padding: 6px;
    flex-wrap: nowrap;
    gap: 6px;
    border-radius: min(var(--header-radius), 22px);
  }

  .header__name {
    display: none;
  }

  .header__logo {
    width: 36px;
    height: 36px;
  }

  .header__actions,
  .header__nav {
    flex-wrap: nowrap;
    gap: 2px;
  }

  .header__link {
    padding: 8px 8px;
    font-size: 15px;
  }

  .header__contact {
    padding: 8px 12px;
    font-size: 15px;
  }
}
</style>
