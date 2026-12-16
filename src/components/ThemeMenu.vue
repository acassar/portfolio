<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useTheme } from '../composables/useTheme'
import type { ThemeId } from '../themes'

const { theme, themeId, themes, setTheme } = useTheme()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const toggle = ref<HTMLButtonElement | null>(null)

function pick(id: ThemeId) {
  setTheme(id)
  open.value = false
  toggle.value?.focus()
}

function onDocumentClick(event: MouseEvent) {
  if (open.value && root.value && !root.value.contains(event.target as Node)) {
    open.value = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    toggle.value?.focus()
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <div ref="root" class="theme-menu" @keydown="onKeydown">
    <button
      ref="toggle"
      type="button"
      class="theme-menu__toggle"
      :aria-expanded="open"
      aria-controls="theme-menu-list"
      :aria-label="`Changer de thème, thème actuel : ${theme.name}`"
      @click="open = !open"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path
          d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7z"
        />
        <circle cx="7.5" cy="11" r="1" />
        <circle cx="10" cy="7" r="1" />
        <circle cx="15" cy="7" r="1" />
      </svg>
      <span class="theme-menu__current">{{ theme.name }}</span>
    </button>

    <div
      v-if="open"
      id="theme-menu-list"
      class="theme-menu__panel"
      role="group"
      aria-label="Thèmes"
    >
      <button
        v-for="item in themes"
        :key="item.id"
        type="button"
        class="theme-menu__item"
        :class="{ 'theme-menu__item--active': item.id === themeId }"
        :aria-pressed="item.id === themeId"
        @click="pick(item.id)"
      >
        <span
          class="theme-menu__swatch"
          aria-hidden="true"
          :style="{ background: item.swatchBg, borderColor: item.swatchAccent }"
        ></span>
        <span class="theme-menu__text">
          <span class="theme-menu__name">{{ item.name }}</span>
          <span class="theme-menu__desc">{{ item.desc }}</span>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.theme-menu {
  position: relative;
}

.theme-menu__toggle {
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  border-radius: var(--btn-radius);
  border: var(--ghost-border);
  background: var(--ghost-bg);
  color: var(--ghost-text);
  font-weight: 500;
}

.theme-menu__panel {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 20;
  width: min(480px, calc(100vw - 48px));
  padding: 8px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 4px;
  border-radius: var(--inner-radius);
  background: var(--menu-bg);
  border: var(--border);
  backdrop-filter: var(--blur-sm);
  -webkit-backdrop-filter: var(--blur-sm);
  box-shadow: var(--card-shadow);
}

.theme-menu__item {
  min-height: 56px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-radius: var(--btn-radius);
  border: 2px solid transparent;
  background: transparent;
  color: var(--text);
  text-align: left;
}

.theme-menu__item--active {
  border-color: var(--eyebrow);
}

.theme-menu__swatch {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 3px solid;
}

.theme-menu__text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.theme-menu__name {
  font-weight: 600;
  font-size: 15px;
}

.theme-menu__desc {
  font-size: 12px;
  color: var(--muted);
}

@media (max-width: 640px) {
  /* Le menu s'ancre sur l'en-tête (sticky) et en prend toute la largeur */
  .theme-menu {
    position: static;
  }

  .theme-menu__toggle {
    width: 44px;
    padding: 0;
    justify-content: center;
  }

  .theme-menu__current {
    display: none;
  }

  .theme-menu__panel {
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    width: auto;
    max-height: calc(100vh - 80px);
    overflow-y: auto;
    grid-template-columns: 1fr;
  }
}
</style>
