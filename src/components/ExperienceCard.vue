<template>
  <div class="experience-card">
    <span class="period">{{ period }}</span>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  period: String,
  description: String
})
</script>

<style scoped>
.experience-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 24px;
  padding: 24px;
  color: #e2e8f0;
  transition: 0.2s;
}

.experience-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255,255,255,0.18);
}

.period {
  display: inline-block;
  margin-bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  color: #cbd5e1;
  font-size: 0.85rem;
}

.experience-card h3 {
  color: white;
  margin-bottom: 10px;
}

.experience-card p {
  color: #cbd5e1;
  line-height: 1.6;
}
</style>