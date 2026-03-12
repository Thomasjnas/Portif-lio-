<template>
  <div class="skill-card">
    {{ text }}
  </div>
</template>

<script setup>
defineProps({
  text: String
})
</script>

<style scoped>
.skill-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px;
  padding: 20px;
  text-align: center;
  color: #e2e8f0;
  transition: 0.2s;
}

.skill-card:hover {
  transform: translateY(-4px);
  background: rgba(255,255,255,0.08);
}
</style>