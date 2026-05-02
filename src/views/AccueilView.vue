<template>
  <div>
    <!-- Hero -->
    <section
      class="relative min-h-screen flex items-center justify-center text-center px-6"
      style="background-image: url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600'); background-size: cover; background-position: center;"
    >
      <!-- Overlay -->
      <div class="absolute inset-0" style="background-color: rgba(26, 10, 0, 0.72);"></div>

      <div class="relative z-10 max-w-3xl mx-auto">
        <h1
          class="text-6xl md:text-8xl font-black mb-4 leading-none"
          style="font-family: 'Playfair Display', serif; color: #F39C12;"
        >
          El Tablao
        </h1>
        <p
          class="text-lg md:text-2xl mb-10 tracking-widest uppercase"
          style="color: #FDF6E3; letter-spacing: 0.2em;"
        >
          Bar Tapas &nbsp;•&nbsp; Concerts Live &nbsp;•&nbsp; Ambiance Espagnole
        </p>
        <RouterLink
          to="/evenements"
          class="inline-block px-10 py-4 text-base font-bold uppercase tracking-widest rounded-sm transition-all duration-300 hover:scale-105 no-underline"
          style="background-color: #C0392B; color: #FDF6E3; letter-spacing: 0.12em;"
        >
          Voir les événements
        </RouterLink>
      </div>

      <!-- Scroll hint -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" style="color: #F39C12; opacity: 0.7;">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>

    <!-- Notre Ambiance -->
    <section class="py-20 px-6" style="background-color: #FDF6E3;">
      <div class="max-w-5xl mx-auto text-center">
        <h2
          class="text-4xl font-bold mb-4"
          style="font-family: 'Playfair Display', serif; color: #8B4513;"
        >
          Notre Ambiance
        </h2>
        <div class="w-16 h-1 mx-auto mb-12" style="background-color: #C0392B;"></div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="card in ambianceCards"
            :key="card.title"
            class="p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            style="background-color: #fff; border-top: 4px solid #C0392B;"
          >
            <div class="text-5xl mb-4">{{ card.emoji }}</div>
            <h3
              class="text-xl font-bold mb-3"
              style="font-family: 'Playfair Display', serif; color: #8B4513;"
            >
              {{ card.title }}
            </h3>
            <p class="text-base leading-relaxed" style="color: #6b5c4c;">
              {{ card.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Prochains événements -->
    <section class="py-20 px-6" style="background-color: #1a0a00;">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <h2
            class="text-4xl font-bold mb-4"
            style="font-family: 'Playfair Display', serif; color: #F39C12;"
          >
            Prochains Événements
          </h2>
          <div class="w-16 h-1 mx-auto" style="background-color: #C0392B;"></div>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="event in upcomingEvents"
            :key="event.id"
            class="rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
            style="background-color: #2a1000;"
          >
            <img
              :src="event.image"
              :alt="event.titre"
              class="w-full h-48 object-cover"
            />
            <div class="p-5">
              <p class="text-xs uppercase tracking-widest mb-2" style="color: #F39C12;">
                {{ formatDate(event.date) }}
              </p>
              <h3
                class="text-lg font-bold mb-2"
                style="font-family: 'Playfair Display', serif; color: #FDF6E3;"
              >
                {{ event.titre }}
              </h3>
              <p class="text-sm leading-relaxed" style="color: #b09070;">
                {{ event.description }}
              </p>
            </div>
          </div>
        </div>

        <div class="text-center mt-10">
          <RouterLink
            to="/evenements"
            class="inline-block px-8 py-3 border-2 text-sm font-bold uppercase tracking-widest rounded-sm transition-all duration-300 hover:bg-yellow-500 no-underline"
            style="border-color: #F39C12; color: #F39C12; letter-spacing: 0.12em;"
            @mouseenter="e => { e.target.style.backgroundColor = '#F39C12'; e.target.style.color = '#1a0a00'; }"
            @mouseleave="e => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#F39C12'; }"
          >
            Tous les événements
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const ambianceCards = [
  {
    emoji: '🥘',
    title: 'Tapas Authentiques',
    description: 'Savourez nos tapas préparées avec des recettes traditionnelles espagnoles : patatas bravas, jamón ibérico, gambas al ajillo et bien plus.',
  },
  {
    emoji: '🎸',
    title: 'Concerts Live',
    description: 'Chaque semaine, des artistes locaux et internationaux enflamment notre scène. Jazz, flamenco, rumba catalane… la musique est notre âme.',
  },
  {
    emoji: '💃',
    title: 'Soirées Flamenco',
    description: 'Plongez dans la magie du flamenco lors de nos soirées thématiques. Robe à volants, guitare et castagnettes — l\'Espagne s\'invite à Paris.',
  },
]

const upcomingEvents = [
  {
    id: 1,
    titre: 'Nuit Flamenco avec Carmen Torres',
    date: '2026-05-15',
    description: 'Une soirée envoûtante avec la danseuse Carmen Torres et son groupe, un voyage au cœur de l\'Andalousie.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=600',
  },
  {
    id: 2,
    titre: 'Jazz & Tapas — Quatuor Río Ebro',
    date: '2026-05-22',
    description: 'Le Quatuor Río Ebro mêle jazz moderne et rythmes ibériques pour une soirée intimiste et chaleureuse.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
  },
  {
    id: 3,
    titre: 'Rumba Catalana — Fiesta Brava',
    date: '2026-06-01',
    description: 'La fête bat son plein avec Fiesta Brava, groupe emblématique de la rumba catalana de Barcelone.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
  },
]

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
</script>
