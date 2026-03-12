<template>
  <div class="page">
    <AppHeader subtitle="Portfólio Programador" />

    <main class="container">
      <section id="home" class="hero">
        <div>
          <span class="badge">Programador</span>
          <h2>Vida de <br> <span class="highlight">Programador</span></h2>
          <p>
            Programar é uma paixão que me faz querer aprender cada dia mais.
          </p>
        </div>

          <div class="info-box">
            <h3>Resumo profissional</h3>
            <p><strong>Nome:</strong> {{ personalInfo.name }}</p>
            <p><strong>Área:</strong> Programador Full Stack e Licenciado em Computação</p>
            <p><strong>Local:</strong> {{ personalInfo.location }}</p>
            <p><strong>Email:</strong> {{ personalInfo.email }}</p>
            <p><strong>GitHub:</strong> {{ personalInfo.github }}</p>
          </div>
      </section>

      <section id="sobre" class="section">
        <SectionTitle
          title="Sobre Mim"
          subtitle="Resumo da minha trajetória como programador"
        />
        <div class="content-box">
          <div class="content-box">
          Programador e Licenciado em Computação com experiência no desenvolvimento de aplicações
          web full stack, incluindo frontend moderno, APIs REST e integração com banco de dados
          relacional. Também atuo com robótica educacional, modelagem 3D e ensino introdutório de
          Inteligência Artificial.
        </div>
        </div>
      </section>

      <section id="habilidades" class="section">
        <SectionTitle
          title="Habilidades"
          subtitle="Competências em destaque nesta área"
        />
        <div class="grid skills-grid">
          <SkillCard v-for="skill in programmerSkills" :key="skill" :text="skill" />
        </div>
      </section>

                <section id="experiencias" class="section">
            <SectionTitle
              title="Experiências Vividas"
              subtitle="Vivências acadêmicas, profissionais e formativas que marcaram minha trajetória"
            />
            <div class="grid projects-grid">
              <ExperienceCard
                v-for="item in programmerExperiences"
                :key="item.title"
                :title="item.title"
                :period="item.period"
                :description="item.description"
              />
            </div>
          </section>

          <section id="formacao" class="section">
            <SectionTitle
              title="Formação"
              subtitle="Minha base acadêmica e técnica"
            />
            <div class="grid projects-grid">
              <ExperienceCard
                v-for="item in education"
                :key="item.title"
                :title="item.title"
                :period="item.period"
                :description="item.description"
              />
            </div>
          </section>

      <section id="projetos" class="section">
        <SectionTitle
          title="Projetos"
          subtitle="Projetos desenvolvidos e linguagens exploradas durante minha carreira"
        />
        <div class="grid projects-grid">
          <ProjectCard
            v-for="project in programmerProjects"
            :key="project.title"
            :project="project"
          />
        </div>
      </section>

              <section id="contato" class="section">
          <SectionTitle
            title="Contato"
            subtitle="Entre em contato para mais informações"
          />
          <div class="grid contact-grid">
            <div class="contact-card">
              <h3>E-mail</h3>
              <p>{{ personalInfo.email }}</p>
            </div>
            <div class="contact-card">
              <h3>GitHub</h3>
              <p>{{ personalInfo.github }}</p>
            </div>
            <div class="contact-card">
              <h3>Telefone</h3>
              <p>{{ personalInfo.phone }}</p>
            </div>
          </div>
        </section>
    </main>
  </div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import SectionTitle from '../components/SectionTitle.vue'
import SkillCard from '../components/SkillCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ExperienceCard from '../components/ExperienceCard.vue'
import {
  personalInfo,
  programmerProjects,
  programmerSkills,
  programmerExperiences,
  education
} from '../data/portfolioData'
</script>

<style scoped>
.page {
  min-height: 100vh;
  background:
    radial-gradient(circle at top, rgba(34,211,238,0.12), transparent 25%),
    linear-gradient(135deg, #020617, #0f172a, #020617);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 24px;
}

.hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 30px;
  padding: 50px 0;
  align-items: center;
}

.badge {
  display: inline-block;
  background: rgba(34, 211, 238, 0.12);
  color: #67e8f9;
  border: 1px solid rgba(34, 211, 238, 0.2);
  padding: 8px 14px;
  border-radius: 999px;
  margin-bottom: 20px;
}

.hero h2 {
  color: white;
  font-size: 3rem;
  margin-bottom: 20px;
}

.highlight {
  color: #67e8f9;
}

.hero p {
  color: #cbd5e1;
  line-height: 1.7;
}

.info-box,
.content-box,
.contact-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 24px;
  padding: 24px;
  color: #e2e8f0;
}

.section {
  padding: 60px 0;
}

.grid {
  display: grid;
  gap: 20px;
}

.skills-grid {
  grid-template-columns: repeat(3, 1fr);
}

.projects-grid {
  grid-template-columns: repeat(3, 1fr);
}

.contact-grid {
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 900px) {
  .hero,
  .skills-grid,
  .projects-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .hero h2 {
    font-size: 2.2rem;
  }
}
</style>