<template>
  <header class="header">
    <div class="container nav">
      <div>
        <h1 class="logo">Thomas Jefferson</h1>
        <p class="subtitle">{{ subtitle }}</p>
      </div>

      <nav class="menu">
        <a href="#home">Home</a>
        <a href="#sobre">Sobre Mim</a>
        <a href="#habilidades">Habilidades</a>
        <a href="#experiências">Experiências</a>
        <a href="#formacao">Formação</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>

      <div class="links">
        <RouterLink to="/programador" class="switch">Programador</RouterLink>
        <RouterLink to="/professor" class="switch">Professor</RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  subtitle: String
})
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(8, 15, 30, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 18px 24px;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.logo {
  color: white;
  margin: 0;
  font-size: 1.6rem;
}

.subtitle {
  color: #94a3b8;
  margin: 4px 0 0;
  font-size: 0.9rem;
}

.menu {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
}

.menu a,
.switch {
  color: #cbd5e1;
  text-decoration: none;
  transition: 0.2s;
}

.menu a:hover,
.switch:hover {
  color: white;
}

.links {
  display: flex;
  gap: 12px;
}
</style>