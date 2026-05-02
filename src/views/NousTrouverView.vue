<template>
  <div style="background-color: #FDF6E3; min-height: 100vh; padding-top: 80px;">
    <!-- Page header -->
    <div class="py-20 px-6 text-center" style="background-color: #1a0a00;">
      <h1
        class="text-5xl font-bold mb-4"
        style="font-family: 'Playfair Display', serif; color: #F39C12;"
      >
        Nous Trouver
      </h1>
      <div class="w-16 h-1 mx-auto mb-4" style="background-color: #C0392B;"></div>
      <p class="text-lg max-w-xl mx-auto" style="color: #FDF6E3; opacity: 0.8;">
        El Tablao vous attend au cœur de Paris. Venez vivre l'expérience espagnole.
      </p>
    </div>

    <!-- Content -->
    <div class="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-start">
      <!-- Info column -->
      <div class="space-y-8">
        <!-- Address -->
        <div
          class="p-7 rounded-xl"
          style="background-color: #fff; border-left: 4px solid #C0392B; box-shadow: 0 2px 12px rgba(139,69,19,0.08);"
        >
          <h2
            class="text-2xl font-bold mb-4"
            style="font-family: 'Playfair Display', serif; color: #8B4513;"
          >
            📍 Adresse
          </h2>
          <p class="text-base font-semibold mb-1" style="color: #1a0a00;">El Tablao</p>
          <p class="text-base" style="color: #6b5c4c;">12 Rue de la Bodega</p>
          <p class="text-base" style="color: #6b5c4c;">75011 Paris, France</p>
        </div>

        <!-- Hours -->
        <div
          class="p-7 rounded-xl"
          style="background-color: #fff; border-left: 4px solid #F39C12; box-shadow: 0 2px 12px rgba(139,69,19,0.08);"
        >
          <h2
            class="text-2xl font-bold mb-5"
            style="font-family: 'Playfair Display', serif; color: #8B4513;"
          >
            🕐 Horaires d'ouverture
          </h2>
          <div class="space-y-2">
            <div class="flex justify-between items-center py-2" style="border-bottom: 1px solid #f0e8da;">
              <span class="font-semibold" style="color: #8B4513;">Lundi</span>
              <span class="text-sm font-bold px-3 py-1 rounded" style="background-color: #fee2e2; color: #C0392B;">Fermé</span>
            </div>
            <div
              v-for="day in openDays"
              :key="day.label"
              class="flex justify-between items-center py-2"
              style="border-bottom: 1px solid #f0e8da;"
            >
              <span class="font-semibold" style="color: #8B4513;">{{ day.label }}</span>
              <span class="text-sm" style="color: #6b5c4c;">{{ day.hours }}</span>
            </div>
          </div>
        </div>

        <!-- Transport -->
        <div
          class="p-7 rounded-xl"
          style="background-color: #fff; border-left: 4px solid #8B4513; box-shadow: 0 2px 12px rgba(139,69,19,0.08);"
        >
          <h2
            class="text-2xl font-bold mb-4"
            style="font-family: 'Playfair Display', serif; color: #8B4513;"
          >
            🚇 Accès
          </h2>
          <div class="space-y-3 text-sm" style="color: #6b5c4c;">
            <p class="flex items-start gap-2">
              <span class="font-bold shrink-0" style="color: #8B4513;">Métro</span>
              Lignes 1 &amp; 5 — Station Bastille (5 min à pied)
            </p>
            <p class="flex items-start gap-2">
              <span class="font-bold shrink-0" style="color: #8B4513;">Bus</span>
              Lignes 29, 56, 69, 76, 86 — Arrêt Bastille
            </p>
            <p class="flex items-start gap-2">
              <span class="font-bold shrink-0" style="color: #8B4513;">Vélo</span>
              Station Vélib' à 100 m — Rue de la Roquette
            </p>
            <p class="flex items-start gap-2">
              <span class="font-bold shrink-0" style="color: #8B4513;">Voiture</span>
              Parking Bastille disponible — 3 Bd de la Bastille
            </p>
          </div>
        </div>
      </div>

      <!-- Map column -->
      <div class="sticky top-24">
        <div
          class="rounded-xl overflow-hidden shadow-lg"
          style="border: 3px solid #8B4513;"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.8573!2d2.3711!3d48.8534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e672145fce6f0b%3A0x6a99ac15a7f03a94!2sBastille%2C%2075011%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
            width="100%"
            height="420"
            style="border: 0; display: block;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Localisation El Tablao"
          ></iframe>
        </div>
        <div
          class="mt-4 p-4 rounded-lg text-center text-sm"
          style="background-color: #fff; color: #6b5c4c; border: 1px solid #e8dcc8;"
        >
          📞 Réservation : <a href="tel:+33140001234" class="font-bold no-underline" style="color: #C0392B;">01 40 00 12 34</a>
          &nbsp;|&nbsp;
          ✉️ <a href="mailto:contact@eltablao.fr" class="font-bold no-underline" style="color: #C0392B;">contact@eltablao.fr</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const openDays = [
  { label: 'Mardi', hours: '18h00 – 02h00' },
  { label: 'Mercredi', hours: '18h00 – 02h00' },
  { label: 'Jeudi', hours: '18h00 – 02h00' },
  { label: 'Vendredi', hours: '18h00 – 03h00' },
  { label: 'Samedi', hours: '17h00 – 03h00' },
  { label: 'Dimanche', hours: '17h00 – 01h00' },
]
</script>
