<script setup lang="ts">
const videos = [
  { title: 'On a testé 10 canapés à moins de 300 €', thumb: '#5B3A63' },
  { title: 'Pourquoi les trains de nuit reviennent', thumb: '#3E4A5E' },
  { title: 'Road trip en Islande, épisode 1', thumb: '#4A5E4E' },
  { title: 'Construire une cabane en 3 jours', thumb: '#6B5A2E' },
]
</script>

<template>
  <div
    class="phone"
    role="img"
    aria-label="Aperçu de l'écran Canapact : liste de vidéos à regarder seul"
  >
    <div class="phone__screen">
      <div class="phone__top">
        <div class="phone__bar">
          <span class="phone__logo">Canapact</span>
          <span class="phone__group">Nous deux</span>
        </div>
        <span class="phone__title">Je peux regarder seul</span>
      </div>
      <div class="phone__list">
        <div v-for="video in videos" :key="video.title" class="phone__row">
          <div class="phone__thumb" :style="{ background: video.thumb }"></div>
          <div class="phone__meta">
            <span class="phone__video">{{ video.title }}</span>
            <span class="phone__status"><span class="phone__led"></span>Léa : sans moi, ok</span>
          </div>
        </div>
      </div>
      <div class="phone__tabs">
        <span class="phone__tab phone__tab--active">Seul</span>
        <span class="phone__tab">Ensemble</span>
        <span class="phone__tab">Mon avis</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phone {
  width: 272px;
  height: 440px;
  border-radius: 36px;
  padding: 10px;
  background: #0e0a11;
  border: var(--phone-border);
  box-shadow: var(--phone-shadow);
}

.phone__screen {
  height: 100%;
  border-radius: 26px;
  overflow: hidden;
  background: #1a1220;
  color: #f4ede6;
  display: flex;
  flex-direction: column;
  font-family: Inter, system-ui, sans-serif;
  font-size: 11px;
  line-height: 1.4;
}

.phone__top {
  padding: 18px 16px 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.phone__bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.phone__logo {
  font-family: Fraunces, Georgia, serif;
  font-size: 17px;
  font-weight: 600;
  color: #f5b044;
}

.phone__group {
  padding: 4px 10px;
  border-radius: 12px;
  border: 1px solid #3a2c44;
  background: #251a2e;
  font-size: 10px;
}

.phone__title {
  font-family: Fraunces, Georgia, serif;
  font-size: 19px;
  line-height: 1.15;
}

.phone__list {
  flex-grow: 1;
  padding: 4px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.phone__row {
  display: flex;
  gap: 8px;
  padding: 7px;
  border-radius: 12px;
  background: #251a2e;
}

.phone__thumb {
  width: 70px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 7px;
}

.phone__meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.phone__video {
  font-weight: 600;
  line-height: 1.25;
}

.phone__status {
  display: flex;
  gap: 6px;
  align-items: center;
  color: #bdb0bc;
  font-size: 10px;
}

.phone__led {
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: #86ae8f;
}

.phone__tabs {
  height: 52px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid #2e2236;
  background: #150f1a;
  font-size: 10px;
  color: #9c8e9b;
}

.phone__tab {
  display: flex;
  align-items: center;
  justify-content: center;
}

.phone__tab--active {
  color: #f5b044;
  font-weight: 600;
}
</style>
