import api from '@/api/api';

export default {
  namespaced: true,
  state: () => ({
    items: [], // Importante: debe ser un array vacío por defecto
    loading: false,
    error: null
  }),
  mutations: {
    setItems(state, data) { state.items = data; },
    setLoading(state, val) { state.loading = val; },
    setError(state, msg) { state.error = msg; }
  },
  actions: {
    async cargar({ commit }) {
      commit('setLoading', true);
      commit('setError', null); // Limpiar errores previos
      try {
        const response = await api.get('/frameworks');
        commit('setItems', response.data);
      } catch (err) {
        commit('setError', 'No se pudo conectar con la API');
      } finally {
        commit('setLoading', false);
      }
    }
  }
};