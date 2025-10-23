<template>
  <main>
    <!-- Hero -->
    <header class="hero-gradient py-5 dark:tw-bg-gradient-to-b dark:tw-from-slate-900 dark:tw-to-slate-950">
      <div class="container">
        <div class="row align-items-center g-4">
          <div class="col-12 col-lg-7">
            <span class="tw-text-brand-600 dark:tw-text-brand-400 tw-font-semibold">Desenvolvedor Full Stack</span>
            <h1 class="display-4 fw-bold mt-2 mb-3">Olá, eu sou o <span class="tw-text-brand-600 tw-dark:tw-text-brand-400">Eliel Filho</span>.</h1>
            <p class="lead mb-4">21 anos, formado pela ETEC de Taquarituba (ADS, 2019–2021) e cursando Full Stack Java pela EBAC (2024–Atual).</p>
            <div class="d-flex gap-2">
              <a href="#projetos" class="btn btn-primary btn-lg">Ver Projetos</a>
              <a href="#contato" class="btn btn-outline-secondary btn-lg">Contato</a>
            </div>
          </div>
          <div class="col-12 col-lg-5">
            <div class="card glass border-0 shadow-sm project-card" data-tilt>
              <div class="card-body">
                <h5 class="card-title mb-3">Stack principal</h5>
                <div class="d-flex flex-wrap gap-2">
                  <span class="badge text-bg-primary">Next.js</span>
                  <span class="badge text-bg-dark">TypeScript</span>
                  <span class="badge text-bg-success">Prisma</span>
                  <span class="badge text-bg-info">PostgreSQL</span>
                  <span class="badge text-bg-warning text-dark">Tailwind</span>
                  <span class="badge text-bg-secondary">Vue</span>
                  <span class="badge text-bg-dark">Nuxt</span>
                  <span class="badge text-bg-danger">Gulp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Sobre -->
    <section id="sobre" class="py-5">
      <div class="container">
        <div class="row g-4 align-items-center">
          <div class="col-12 col-lg-7 reveal">
            <h2 class="h1 fw-bold mb-3">Sobre mim</h2>
            <p class="mb-3">Sou desenvolvedor Full Stack com foco em criação de experiências web rápidas, acessíveis e responsivas. Gosto de unir praticidade e boas práticas, utilizando ferramentas modernas como Next.js, Tailwind e TypeScript.</p>
            <p class="mb-0">Busco projetos com impacto real e alta qualidade, desde landing pages eficientes até aplicações com banco de dados e autenticação.</p>
          </div>
          <div class="col-12 col-lg-5 reveal">
            <div class="p-4 rounded-3 glass">
              <h3 class="h5">Formação</h3>
              <ul class="mb-0 tw-list-disc tw-ps-5">
                <li>ETEC de Taquarituba — ADS (2019–2021)</li>
                <li>EBAC — Full Stack Java (2024–Atual)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
  </section>

    <!-- Habilidades -->
    <section id="habilidades" class="py-5 tw-bg-slate-950">
      <div class="container">
        <h2 class="h1 fw-bold mb-4">Habilidades</h2>
        <div class="row g-4">
          <div v-for="cat in skills" :key="cat.title" class="col-12 col-lg-6 reveal">
            <div class="card bg-body-tertiary border-0 h-100">
              <div class="card-body">
                <h3 class="h5 mb-3">{{ cat.title }}</h3>
                <div v-for="s in cat.items" :key="s.label" class="mb-3">
                  <div class="d-flex align-items-center mb-1">
                    <img :src="s.icon" :alt="s.label" width="22" height="22" class="me-2" loading="lazy" />
                    <span class="me-auto">{{ s.label }}</span>
                    <small class="text-muted">{{ s.percent }}%</small>
                  </div>
                  <div class="progress" role="progressbar" :aria-valuenow="s.percent" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar bg-primary" :style="{ width: s.percent + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Projetos -->
    <section id="projetos" class="py-5 tw-bg-slate-900">
      <div class="container">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h1 fw-bold mb-0">Projetos em Destaque</h2>
          <span class="text-muted">Open Source & Deploy</span>
        </div>
        <div class="row g-4">
          <div v-for="p in projects" :key="p.title" class="col-12 col-md-6 col-xl-4 reveal">
            <ProjectCard :title="p.title" :tech="p.tech" :website="p.website" :repo="p.repo" />
          </div>
        </div>
      </div>
    </section>

    <!-- Contato -->
    <section id="contato" class="py-5">
      <div class="container">
        <div class="row align-items-center g-4">
          <div class="col-12 col-lg-8 reveal">
            <h2 class="h1 fw-bold mb-3">Vamos conversar</h2>
            <p class="mb-4">Aberto a oportunidades como desenvolvedor Full Stack e projetos freelance. Entre em contato para criarmos algo excelente.</p>
            <div class="d-flex flex-wrap gap-2">
              <a class="btn btn-primary" href="mailto:elielfilho9@outlook.com">E-mail</a>
              <a class="btn btn-outline-secondary" href="https://github.com/elielfilhodev" target="_blank" rel="noopener">GitHub</a>
              <a class="btn btn-outline-secondary" href="https://www.linkedin.com/in/eliel-filho-8083a3359/" target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
          <div class="col-12 col-lg-4 reveal">
            <div class="p-4 rounded-3 glass">
              <h3 class="h6 text-uppercase text-muted">Disponibilidade</h3>
              <p class="mb-1">Remoto, híbrido ou presencial (SP interior).</p>
              <h3 class="h6 text-uppercase text-muted mt-3">Linguagens</h3>
              <p class="mb-0">TypeScript, JavaScript, Java, SQL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const icon = (folder: string, file: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${folder}/${file}`

const skills = [
  {
    title: 'Java + Spring',
    items: [
      { label: 'Java', percent: 70, icon: icon('java', 'java-original.svg') },
      { label: 'Spring', percent: 70, icon: icon('spring', 'spring-original.svg') }
    ]
  },
  {
    title: 'Frontend',
    items: [
      { label: 'HTML5', percent: 90, icon: icon('html5', 'html5-original.svg') },
      { label: 'CSS3', percent: 90, icon: icon('css3', 'css3-original.svg') },
      { label: 'TypeScript', percent: 60, icon: icon('typescript', 'typescript-original.svg') },
      { label: 'React / Next.js', percent: 70, icon: icon('nextjs', 'nextjs-original.svg') },
      { label: 'Vue / Nuxt', percent: 70, icon: icon('vuejs', 'vuejs-original.svg') },
      { label: 'Tailwind', percent: 70, icon: icon('tailwindcss', 'tailwindcss-original.svg') }
    ]
  },
  {
    title: 'Backend',
    items: [
      { label: 'Node.js', percent: 80, icon: icon('nodejs', 'nodejs-original.svg') },
      { label: 'TypeScript', percent: 60, icon: icon('typescript', 'typescript-original.svg') },
      { label: 'Prisma', percent: 50, icon: icon('prisma', 'prisma-original.svg') }
    ]
  },
  {
    title: 'Databases',
    items: [
      { label: 'PostgreSQL', percent: 70, icon: icon('postgresql', 'postgresql-original.svg') },
      { label: 'MySQL', percent: 70, icon: icon('mysql', 'mysql-original.svg') },
      { label: 'SQL Server', percent: 70, icon: icon('microsoftsqlserver', 'microsoftsqlserver-plain.svg') },
      { label: 'MongoDB', percent: 60, icon: icon('mongodb', 'mongodb-original.svg') },
      { label: 'SQLite', percent: 60, icon: icon('sqlite', 'sqlite-original.svg') }
    ]
  }
]

const projects = [
  {
    title: 'Dashboard Financeiro (DB real)',
    tech: 'Next.js 14, Prisma, PostgreSQL (Neon), NextAuth, Tailwind',
    website: 'https://dashboard-financeiro-next-neon.vercel.app/',
    repo: 'https://github.com/elielfilhodev/dashboard-financeiro-next-neon'
  },
  {
    title: 'Landing Page — Petshop',
    tech: 'Next.js, CSS, TypeScript',
    website: 'https://landing-page-pet-ul2u.vercel.app/',
    repo: 'https://github.com/elielfilhodev/landing-page-pet'
  },
  {
    title: 'Landing Page — The Last of Us',
    tech: 'HTML, SCSS, JavaScript, Gulp',
    website: 'https://tlou-landing-page.vercel.app/',
    repo: 'https://github.com/elielfilhodev/tlou-landing-page'
  },
  {
    title: 'Website estático — Hossony Luthier',
    tech: 'HTML, CSS, JavaScript',
    website: 'https://luthierhossony.com/',
    repo: 'https://github.com/elielfilhodev/hossony-luthierblog'
  },
  {
    title: 'CRUD Usuários c/ Banco de Dados',
    tech: 'Next.js, TypeScript, SQLite, NeonDB',
    website: 'https://app-bd-next-sqlite.vercel.app/',
    repo: 'https://github.com/elielfilhodev/app-bd-next-sqlite'
  },
  {
    title: 'Landing Page — Barbeiro (Vue + Nuxt)',
    tech: 'Vue.js, Nuxt.js, CSS, TypeScript',
    website: 'https://barber-landing-page-three.vercel.app/',
    repo: 'https://github.com/elielfilhodev/barber-landing-page'
  }
]
</script>
