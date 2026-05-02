<template>
  <div style="background-color: #FDF6E3; min-height: 100vh; padding-top: 80px;">
    <!-- Page header -->
    <div
      class="py-20 px-6 text-center"
      style="background-color: #1a0a00;"
    >
      <h1
        class="text-5xl font-bold mb-4"
        style="font-family: 'Playfair Display', serif; color: #F39C12;"
      >
        Nos Événements
      </h1>
      <div class="w-16 h-1 mx-auto mb-4" style="background-color: #C0392B;"></div>
      <p class="text-lg max-w-xl mx-auto" style="color: #FDF6E3; opacity: 0.8;">
        Concerts live, soirées flamenco, nuits jazz… Découvrez notre programmation et réservez votre table.
      </p>
    </div>

    <!-- Events grid -->
    <div class="max-w-6xl mx-auto px-6 py-16">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article
          v-for="event in events"
          :key="event.id"
          class="rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
          style="background-color: #fff; border: 1px solid #e8dcc8;"
        >
          <div class="relative overflow-hidden h-52">
            <img
              :src="event.image"
              :alt="event.titre"
              class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div
              class="absolute top-3 left-3 px-3 py-1 text-xs font-bold uppercase rounded-sm"
              style="background-color: #C0392B; color: #FDF6E3; letter-spacing: 0.08em;"
            >
              {{ event.genre }}
            </div>
          </div>

          <div class="p-6 flex flex-col flex-1">
            <p class="text-xs uppercase tracking-widest mb-2" style="color: #F39C12; font-weight: 700;">
              {{ formatDate(event.date) }}
            </p>
            <h2
              class="text-xl font-bold mb-3"
              style="font-family: 'Playfair Display', serif; color: #8B4513;"
            >
              {{ event.titre }}
            </h2>
            <p class="text-sm leading-relaxed mb-5 flex-1" style="color: #6b5c4c;">
              {{ event.description }}
            </p>

            <div class="flex items-center justify-between mt-auto pt-4" style="border-top: 1px solid #e8dcc8;">
              <span class="text-sm font-semibold" style="color: #8B4513;">
                🕗 {{ event.heure }}
              </span>
              <button
                class="px-5 py-2 text-sm font-bold uppercase tracking-wider rounded-sm transition-all duration-200 cursor-pointer border-0"
                style="background-color: #C0392B; color: #FDF6E3; letter-spacing: 0.08em;"
                @mouseenter="e => e.target.style.backgroundColor = '#a93226'"
                @mouseleave="e => e.target.style.backgroundColor = '#C0392B'"
              >
                En savoir plus
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
const events = [
  {
    id: 1,
    titre: 'Nuit Flamenco avec Carmen Torres',
    date: '2026-05-15',
    heure: '21h00',
    genre: 'Flamenco',
    description: 'Une soirée envoûtante avec la danseuse Carmen Torres et son groupe. Un voyage au cœur de l\'Andalousie, entre passion et tradition.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=600',
  },
  {
    id: 2,
    titre: 'Jazz & Tapas — Quatuor Río Ebro',
    date: '2026-05-22',
    heure: '20h30',
    genre: 'Jazz',
    description: 'Le Quatuor Río Ebro mêle jazz moderne et rythmes ibériques pour une soirée intimiste et chaleureuse dans l\'esprit de El Tablao.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
  },
  {
    id: 3,
    titre: 'Rumba Catalana — Fiesta Brava',
    date: '2026-06-01',
    heure: '21h30',
    genre: 'Rumba',
    description: 'La fête bat son plein avec Fiesta Brava, groupe emblématique de la rumba catalana de Barcelone. Dansez jusqu\'à l\'aube !',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
  },
  {
    id: 4,
    titre: 'Soirée Guitare Flamenca — Diego Morales',
    date: '2026-06-07',
    heure: '20h00',
    genre: 'Flamenco',
    description: 'Diego Morales, virtuose de la guitare flamenca, vous offre une performance solo à couper le souffle. Intimité et passion garanties.',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600',
  },
  {
    id: 5,
    titre: 'Flamenco-Pop Fusion — Las Mariposas',
    date: '2026-06-14',
    heure: '21h00',
    genre: 'Fusion',
    description: 'Las Mariposas revisitent les classiques du flamenco avec une touche pop moderne. Une fusion audacieuse et entraînante pour toute la tablée.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600',
  },
  {
    id: 6,
    titre: 'Fête de la Saint-Jean — Gran Tablao',
    date: '2026-06-24',
    heure: '20h00',
    genre: 'Fête',
    description: 'Pour la Saint-Jean, El Tablao vous convie à sa grande fiesta annuelle : 3 groupes, feux de joie, sangria et tapas à volonté toute la nuit.',
    image: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600',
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
