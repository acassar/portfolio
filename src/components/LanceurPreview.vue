<script setup lang="ts">
const categories = ['★ Favoris', 'Récents', 'Jeux', 'Outils', 'Web']
const tiles = [
  { name: 'Baldur’s Gate 3', short: 'BG3', icon: '#F0A35E', selected: true },
  { name: 'Steam', short: 'ST', icon: '#8DB4E2', selected: false },
  { name: 'VS Code', short: 'VS', icon: '#7FB6F0', selected: false },
  { name: 'Discord', short: 'DI', icon: '#A9A2F5', selected: false },
  { name: 'Canapact', short: 'CA', icon: '#F5B044', selected: false },
  { name: 'Home Assistant', short: 'HA', icon: '#7FD1E8', selected: false },
]
</script>

<template>
  <div
    class="window"
    role="img"
    aria-label="Aperçu de la fenêtre du Lanceur : barre de recherche, rail de catégories et grille de tuiles"
  >
    <div class="window__titlebar">
      <span class="window__app">Lanceur</span>
      <span class="window__controls"><span>—</span><span>✕</span></span>
    </div>
    <div class="window__body">
      <div class="window__rail">
        <span
          v-for="(category, index) in categories"
          :key="category"
          class="window__category"
          :class="{ 'window__category--active': index === 0 }"
          >{{ category }}</span
        >
      </div>
      <div class="window__main">
        <div class="window__search">
          <span class="window__search-icon">⌕</span><span>bg3</span
          ><span class="window__caret"></span>
        </div>
        <div class="window__grid">
          <div
            v-for="tile in tiles"
            :key="tile.name"
            class="window__tile"
            :class="{ 'window__tile--selected': tile.selected }"
          >
            <span class="window__icon" :style="{ background: tile.icon }">{{ tile.short }}</span>
            <span class="window__label">{{ tile.name }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="window__status"><span>Entrée pour lancer</span><span>Win + Alt + Espace</span></div>
  </div>
</template>

<style scoped>
.window {
  width: 100%;
  max-width: 420px;
  border-radius: 14px;
  overflow: hidden;
  background: #15171c;
  border: var(--phone-border);
  box-shadow: var(--phone-shadow);
  color: #ebe8e2;
  font-family: Inter, system-ui, sans-serif;
  font-size: 11px;
  line-height: 1.4;
}

.window__titlebar {
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  background: #0f1218;
  border-bottom: 1px solid #2b3039;
}

.window__app {
  font-weight: 600;
  color: #8d919b;
}

.window__controls {
  display: flex;
  gap: 10px;
  color: #5d626d;
}

.window__body {
  display: flex;
  min-height: 240px;
}

.window__rail {
  width: 92px;
  flex-shrink: 0;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-right: 1px solid #2b3039;
  background: #121419;
}

.window__category {
  padding: 6px 8px;
  color: #8d919b;
}

.window__category--active {
  border-radius: 6px;
  background: #252932;
  color: #ebe8e2;
  font-weight: 600;
}

.window__main {
  flex-grow: 1;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.window__search {
  height: 30px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border-radius: 8px;
  background: #1d2027;
  border: 1px solid #f0a35e;
}

.window__search-icon {
  color: #f0a35e;
}

.window__caret {
  width: 1px;
  height: 14px;
  background: #ebe8e2;
}

.window__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.window__tile {
  padding: 10px 6px;
  border-radius: 8px;
  background: #1d2027;
  border: 1px solid #2b3039;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.window__tile--selected {
  background: #252932;
  border-color: #f0a35e;
}

.window__icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 10px;
  color: #15171c;
}

.window__label {
  font-size: 10px;
  text-align: center;
  line-height: 1.2;
}

.window__status {
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-top: 1px solid #2b3039;
  color: #8d919b;
  font-size: 10px;
}
</style>
