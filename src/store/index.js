import { createStore } from 'vuex';
// Importa tus módulos (asegúrate de que los archivos existan)
import auth from './modules/auth';
import frameworks from './modules/frameworks';

export default createStore({
  // Módulos registrados para separar la lógica
  modules: {
    auth,
    frameworks
  },
  
  // Activa el modo estricto en desarrollo para asegurar 
  // que el estado solo se cambie mediante mutaciones.
  strict: process.env.NODE_ENV !== 'production'
});