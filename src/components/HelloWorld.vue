<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <p class="subtitle">Aplicación de gestión con Vue 3, Vuex y Vue Router</p>

    <div class="info-grid">
      <div class="card">
        <h3>🔐 Autenticación</h3>
        <p>Login seguro con Vuex. Usa <code>admin / 123</code> para entrar.</p>
      </div>
      <div class="card">
        <h3>📋 Dashboard</h3>
        <p>Visualiza frameworks desde una API REST con <code>json-server</code>.</p>
      </div>
      <div class="card">
        <h3>🛡️ Rutas Protegidas</h3>
        <p>Navigation Guards redirigen al login si no hay sesión activa.</p>
      </div>
    </div>

    <a href="/login" class="btn">Ir al Login →</a>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>

<style scoped>
.hello {
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
  text-align: center;
  font-family: Arial, sans-serif;
}
h1 {
  color: #2c3e50;
  margin-bottom: 8px;
}
.subtitle {
  color: #666;
  margin-bottom: 30px;
}
.info-grid {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 30px;
}
.card {
  background: #f9f9f9;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px 20px;
  width: 180px;
  text-align: left;
}
.card h3 {
  margin: 0 0 8px;
  font-size: 1em;
  color: #2c3e50;
}
.card p {
  margin: 0;
  font-size: 0.85em;
  color: #555;
}
code {
  background: #eee;
  padding: 1px 4px;
  border-radius: 3px;
  font-size: 0.9em;
}
.btn {
  display: inline-block;
  padding: 10px 24px;
  background-color: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: bold;
  transition: background-color 0.2s;
}
.btn:hover {
  background-color: #369f6e;
}
</style>
