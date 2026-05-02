import { createRouter, createWebHistory } from 'vue-router'
import AccueilView from '../views/AccueilView.vue'
import EvenementsView from '../views/EvenementsView.vue'
import NousTrouverView from '../views/NousTrouverView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  { path: '/', component: AccueilView },
  { path: '/evenements', component: EvenementsView },
  { path: '/nous-trouver', component: NousTrouverView },
  { path: '/contact', component: ContactView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})
