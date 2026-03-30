<template>
  <div class="login-container">
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="form.username" type="text" placeholder="Usuario (admin)" required />
      <input v-model="form.password" type="password" placeholder="Contraseña (123)" required />
      
      <button :disabled="loading" type="submit">
        {{ loading ? 'Cargando...' : 'Entrar' }}
      </button>
    </form>

    <!-- Mostrar error del Store -->
    <p v-if="error" style="color: red;">{{ error }}</p>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

const form = reactive({ username: '', password: '' });

// Mapeamos estado del módulo 'auth'
const loading = computed(() => store.state.auth.loading);
const error = computed(() => store.state.auth.error);

const handleLogin = async () => {
  try {
    // Despachamos la acción del módulo auth
    await store.dispatch('auth/login', { ...form });
    // Si la promesa se resuelve con éxito, vamos al dashboard
    router.push('/dashboard');
  } catch (err) {
    console.error("Error en login:", err);
  }
};
</script>

<style scoped>
.login-container {
  max-width: 300px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: center;
  font-family: Arial, sans-serif;
}
input {
  display: block;
  width: 90%;
  margin: 10px auto;
  padding: 8px;
}
button {
  width: 95%;
  padding: 10px;
  background-color: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}
button:disabled { background-color: #ccc; }
.error { color: red; font-size: 0.9em; margin-top: 10px; }
</style>