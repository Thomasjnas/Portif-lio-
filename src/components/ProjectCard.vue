<template>
  <div class="project-card">
    <div class="tags">
      <span v-for="tech in project.tech" :key="tech">{{ tech }}</span>
    </div>

    <h3>{{ project.title }}</h3>
    <p>{{ project.description }}</p>
  </div>
</template>

<script setup>
defineProps({
  project: Object
})
</script>

<style scoped>
.project-card {
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 24px;
  padding: 24px;
  color: white;
  transition: 0.2s;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: rgba(34, 211, 238, 0.35);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tags span {
  background: rgba(34, 211, 238, 0.12);
  color: #67e8f9;
  border: 1px solid rgba(34, 211, 238, 0.2);
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 0.8rem;
}

.project-card h3 {
  margin-bottom: 12px;
}

.project-card p {
  color: #cbd5e1;
  line-height: 1.6;
}
</style>