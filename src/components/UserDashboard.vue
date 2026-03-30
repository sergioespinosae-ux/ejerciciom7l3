<template>
  <div class="dashboard">
    <header>
      <h1>Hola, {{ username }}</h1>
      <button @click="handleLogout">Cerrar Sesión</button>
    </header>

    <section>
      <h2>Lista de Frameworks</h2>

      <!-- 1. Mostrar carga -->
      <div v-if="loading">Cargando datos desde la API...</div>

      <!-- 2. Mostrar error si falla -->
      <div v-else-if="error" style="color: red;">
        Error: {{ error }}
      </div>

      <!-- 3. Lista de items (Tabla) -->
      <table v-else border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Versión</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in frameworks" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.nombre }}</td>
            <td>{{ item.version }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

// Mapeamos datos desde los módulos de Vuex
const username = computed(() => store.state.auth.username);
const frameworks = computed(() => store.state.frameworks.items);
const loading = computed(() => store.state.frameworks.loading);
const error = computed(() => store.state.frameworks.error);

// Al montar el componente, disparamos la carga de datos
onMounted(() => {
  store.dispatch('frameworks/cargar');
});

const handleLogout = () => {
  store.dispatch('auth/doLogout');
  router.push('/login');
};
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #42b983;
  margin-bottom: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}
th, td {
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
}
th { background-color: #f4f4f4; }
tr:nth-child(even) { background-color: #fafafa; }
</style>