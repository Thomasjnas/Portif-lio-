<template>
  <div class="section-title">
    <h2>{{ title }}</h2>
    <p>{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String
})
</script>

<style scoped>
.section-title {
  text-align: center;
  margin-bottom: 30px;
}

.section-title h2 {
  color: white;
  font-size: 2rem;
  margin-bottom: 10px;
}

.section-title p {
  color: #cbd5e1;
}
</style>