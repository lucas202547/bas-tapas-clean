<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
    style="background-color: #1a0a00;"
  >
    <!-- Logo -->
    <RouterLink
      to="/"
      class="text-2xl font-bold tracking-wide no-underline"
      style="font-family: 'Playfair Display', serif; color: #F39C12;"
    >
      El Tablao
    </RouterLink>

    <!-- Desktop links -->
    <ul class="hidden md:flex items-center gap-8 list-none m-0 p-0">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          class="text-sm font-semibold tracking-wider uppercase transition-colors duration-200 no-underline"
          :style="isActive(link.to) ? 'color: #C0392B;' : 'color: #FDF6E3;'"
          style="letter-spacing: 0.08em;"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>

    <!-- Mobile hamburger -->
    <button
      class="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
      @click="menuOpen = !menuOpen"
      aria-label="Menu"
    >
      <span
        v-for="i in 3"
        :key="i"
        class="block w-6 h-0.5 transition-all duration-300"
        style="background-color: #FDF6E3;"
      ></span>
    </button>

    <!-- Mobile menu -->
    <div
      v-if="menuOpen"
      class="absolute top-full left-0 right-0 py-4 flex flex-col items-center gap-4 md:hidden"
      style="background-color: #1a0a00;"
    >
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="text-sm font-semibold tracking-wider uppercase no-underline py-2"
        :style="isActive(link.to) ? 'color: #C0392B;' : 'color: #FDF6E3;'"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/evenements', label: 'Événements' },
  { to: '/nous-trouver', label: 'Nous Trouver' },
  { to: '/contact', label: 'Contact' },
]

function isActive(path) {
  return route.path === path
}
</script>
