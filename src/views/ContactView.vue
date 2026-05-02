<template>
  <div style="background-color: #FDF6E3; min-height: 100vh; padding-top: 80px;">
    <!-- Page header -->
    <div class="py-20 px-6 text-center" style="background-color: #1a0a00;">
      <h1
        class="text-5xl font-bold mb-4"
        style="font-family: 'Playfair Display', serif; color: #F39C12;"
      >
        Nous Contacter
      </h1>
      <div class="w-16 h-1 mx-auto mb-4" style="background-color: #C0392B;"></div>
      <p class="text-lg max-w-xl mx-auto" style="color: #FDF6E3; opacity: 0.8;">
        Une question, une réservation de groupe ? Écrivez-nous, nous répondons sous 24h.
      </p>
    </div>

    <div class="max-w-2xl mx-auto px-6 py-16">
      <!-- Success message -->
      <div
        v-if="submitted"
        class="p-8 rounded-xl text-center shadow-md mb-8"
        style="background-color: #fff; border: 2px solid #C0392B;"
      >
        <div class="text-5xl mb-4">🎉</div>
        <h2
          class="text-2xl font-bold mb-2"
          style="font-family: 'Playfair Display', serif; color: #8B4513;"
        >
          ¡Muchas gracias !
        </h2>
        <p style="color: #6b5c4c;">
          Votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.
        </p>
        <button
          class="mt-6 px-6 py-2 text-sm font-bold uppercase tracking-wider rounded-sm border-0 cursor-pointer transition-all duration-200"
          style="background-color: #C0392B; color: #FDF6E3;"
          @click="submitted = false; resetForm()"
        >
          Envoyer un autre message
        </button>
      </div>

      <!-- Form -->
      <form
        v-else
        class="p-8 md:p-10 rounded-xl shadow-md space-y-6"
        style="background-color: #fff; border: 1px solid #e8dcc8;"
        @submit.prevent="handleSubmit"
      >
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Nom -->
          <div>
            <label class="block text-sm font-bold mb-2" style="color: #8B4513;">
              Nom complet <span style="color: #C0392B;">*</span>
            </label>
            <input
              v-model="form.nom"
              type="text"
              placeholder="Juan García"
              required
              class="w-full px-4 py-3 rounded-md text-sm outline-none transition-all duration-200"
              style="border: 2px solid #e8dcc8; background-color: #fdfaf5; color: #1a0a00;"
              @focus="e => e.target.style.borderColor = '#C0392B'"
              @blur="e => e.target.style.borderColor = '#e8dcc8'"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-bold mb-2" style="color: #8B4513;">
              Adresse email <span style="color: #C0392B;">*</span>
            </label>
            <input
              v-model="form.email"
              type="email"
              placeholder="juan@example.com"
              required
              class="w-full px-4 py-3 rounded-md text-sm outline-none transition-all duration-200"
              style="border: 2px solid #e8dcc8; background-color: #fdfaf5; color: #1a0a00;"
              @focus="e => e.target.style.borderColor = '#C0392B'"
              @blur="e => e.target.style.borderColor = '#e8dcc8'"
            />
          </div>
        </div>

        <!-- Téléphone -->
        <div>
          <label class="block text-sm font-bold mb-2" style="color: #8B4513;">
            Téléphone
          </label>
          <input
            v-model="form.telephone"
            type="tel"
            placeholder="+33 6 00 00 00 00"
            class="w-full px-4 py-3 rounded-md text-sm outline-none transition-all duration-200"
            style="border: 2px solid #e8dcc8; background-color: #fdfaf5; color: #1a0a00;"
            @focus="e => e.target.style.borderColor = '#C0392B'"
            @blur="e => e.target.style.borderColor = '#e8dcc8'"
          />
        </div>

        <!-- Sujet -->
        <div>
          <label class="block text-sm font-bold mb-2" style="color: #8B4513;">
            Sujet
          </label>
          <select
            v-model="form.sujet"
            class="w-full px-4 py-3 rounded-md text-sm outline-none transition-all duration-200 cursor-pointer"
            style="border: 2px solid #e8dcc8; background-color: #fdfaf5; color: #1a0a00;"
            @focus="e => e.target.style.borderColor = '#C0392B'"
            @blur="e => e.target.style.borderColor = '#e8dcc8'"
          >
            <option value="">Sélectionnez un sujet…</option>
            <option value="reservation">Réservation de groupe</option>
            <option value="evenement">Informations événement</option>
            <option value="privatisation">Privatisation du bar</option>
            <option value="presse">Presse &amp; partenariat</option>
            <option value="autre">Autre demande</option>
          </select>
        </div>

        <!-- Message -->
        <div>
          <label class="block text-sm font-bold mb-2" style="color: #8B4513;">
            Message <span style="color: #C0392B;">*</span>
          </label>
          <textarea
            v-model="form.message"
            rows="5"
            placeholder="Votre message…"
            required
            class="w-full px-4 py-3 rounded-md text-sm outline-none transition-all duration-200 resize-none"
            style="border: 2px solid #e8dcc8; background-color: #fdfaf5; color: #1a0a00;"
            @focus="e => e.target.style.borderColor = '#C0392B'"
            @blur="e => e.target.style.borderColor = '#e8dcc8'"
          ></textarea>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full py-4 text-base font-bold uppercase tracking-widest rounded-md border-0 cursor-pointer transition-all duration-200"
          style="background-color: #C0392B; color: #FDF6E3; letter-spacing: 0.12em;"
          @mouseenter="e => e.target.style.backgroundColor = '#a93226'"
          @mouseleave="e => e.target.style.backgroundColor = '#C0392B'"
        >
          Envoyer le message
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const submitted = ref(false)

const form = reactive({
  nom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
})

function resetForm() {
  form.nom = ''
  form.email = ''
  form.telephone = ''
  form.sujet = ''
  form.message = ''
}

function handleSubmit() {
  submitted.value = true
}
</script>
