<script setup lang="ts">
import ArrowIcon from './ArrowIcon.vue'
import CanapactPreview from './CanapactPreview.vue'
import LanceurPreview from './LanceurPreview.vue'
import { FEATURED_PROJECTS, UPCOMING_PROJECTS } from '../data/projects'

const previews = {
  canapact: CanapactPreview,
  lanceur: LanceurPreview,
}
</script>

<template>
  <section id="projets" class="projects container">
    <div class="projects__heading">
      <p class="section-label">01 · Projets</p>
      <h2 class="section-title projects__title">Projets personnels</h2>
    </div>

    <article
      v-for="(project, index) in FEATURED_PROJECTS"
      :key="project.id"
      class="project surface"
      :class="{ 'project--reversed': index % 2 === 1 }"
    >
      <div class="project__body">
        <div class="project__chips">
          <span class="chip chip--online">
            <span class="dot project__online-dot" aria-hidden="true"></span>{{ project.status }}
          </span>
          <span v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</span>
        </div>
        <h3 class="section-title project__name">{{ project.name }}</h3>
        <p v-if="project.tagline" class="project__tagline">{{ project.tagline }}</p>
        <p class="project__description">{{ project.description }}</p>
        <ul class="bullets">
          <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
        </ul>
        <p v-if="project.stack" class="project__stack">{{ project.stack }}</p>
        <div class="project__actions">
          <a
            :href="project.link.href"
            target="_blank"
            rel="noopener"
            class="btn"
            :class="project.link.primary ? 'btn--primary' : 'btn--secondary'"
          >
            {{ project.link.label }}
            <ArrowIcon />
          </a>
          <span v-if="project.link.caption" class="project__caption">{{
            project.link.caption
          }}</span>
        </div>
      </div>
      <div class="project__preview">
        <component :is="previews[project.id]" />
      </div>
    </article>

    <div class="upcoming">
      <div class="upcoming__heading">
        <h3 class="section-title upcoming__title">D'autres en préparation</h3>
        <a href="https://github.com/acassar" target="_blank" rel="noopener" class="upcoming__link">
          Suivre l'avancement sur GitHub ↗
        </a>
      </div>
      <div class="upcoming__grid">
        <div v-for="item in UPCOMING_PROJECTS" :key="item.name" class="upcoming__card">
          <div class="upcoming__top">
            <span class="upcoming__kind">{{ item.kind }}</span>
            <span class="chip upcoming__status">
              <span
                class="dot upcoming__dot"
                aria-hidden="true"
                :style="{ background: item.active ? 'var(--online-dot)' : 'var(--eyebrow)' }"
              ></span>
              {{ item.status }}
            </span>
          </div>
          <h4 class="upcoming__name">{{ item.name }}</h4>
          <p class="upcoming__description">{{ item.description }}</p>
          <p class="upcoming__stack">{{ item.stack }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding-top: 40px;
  padding-bottom: 120px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.projects__heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.projects__title {
  font-size: 48px;
}

.project {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  align-items: center;
  padding: 44px;
}

.project--reversed {
  flex-direction: row-reverse;
}

.project__body {
  flex: 999 1 420px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.project__preview {
  flex: 1 1 300px;
  display: flex;
  justify-content: center;
}

.project__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.project__online-dot {
  background: var(--online-dot);
  box-shadow: var(--online-shadow);
}

.project__name {
  font-size: 44px;
  line-height: 1.05;
}

.project__tagline {
  margin: 0;
  font-size: 18px;
  font-style: italic;
  color: var(--tagline);
  text-shadow: var(--tagline-shadow);
}

.project__description {
  margin: 0;
  font-size: 17px;
  color: var(--soft);
}

.project__stack {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

.project__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  margin-top: 8px;
}

.project__caption {
  font-size: 14px;
  color: var(--muted);
}

.upcoming {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 16px;
}

.upcoming__heading {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: baseline;
  justify-content: space-between;
}

.upcoming__title {
  font-size: 28px;
  letter-spacing: -0.01em;
}

.upcoming__link {
  min-height: 44px;
  display: flex;
  align-items: center;
  font-weight: 600;
  color: var(--link);
}

.upcoming__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.upcoming__card {
  padding: 24px;
  border-radius: var(--inner-radius);
  background: var(--inner-bg);
  border: var(--inner-border);
  border-style: dashed;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.upcoming__top {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.upcoming__kind {
  font-family: var(--head);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--label);
}

.upcoming__status {
  padding: 3px 10px;
  font-size: 12px;
  gap: 6px;
}

.upcoming__dot {
  width: 6px;
  height: 6px;
}

.upcoming__name {
  margin: 0;
  font-family: var(--head);
  font-size: 22px;
  font-weight: var(--h1-weight);
  line-height: 1.2;
  color: var(--text);
}

.upcoming__description {
  margin: 0;
  font-size: 15px;
  color: var(--soft);
}

.upcoming__stack {
  margin: auto 0 0;
  padding-top: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
}

@media (max-width: 640px) {
  .projects__title {
    font-size: 36px;
  }
  .project {
    padding: 28px 22px;
  }
  .project__name {
    font-size: 36px;
  }
}
</style>
