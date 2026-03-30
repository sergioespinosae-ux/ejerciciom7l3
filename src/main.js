import { createApp } from 'vue';
import App from './App.vue';
import store from './store'; // Importa el index.js que acabamos de crear
import router from './router';

createApp(App)
  .use(store)   // Conecta Store
  .use(router)  // Conecta Router
  .mount('#app');