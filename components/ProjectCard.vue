<template>
  <div class="card h-100 project-card" data-tilt>
    <div class="card-body d-flex flex-column">
      <h3 class="h5">{{ title }}</h3>
      <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
        <img v-for="i in iconList" :key="i.alt" :src="i.src" :alt="i.alt" width="22" height="22" loading="lazy" />
      </div>
      <p class="text-muted mb-3">{{ tech }}</p>
      <div class="mt-auto d-flex gap-2 flex-wrap">
        <a v-if="website" class="btn btn-sm btn-primary" :href="website" target="_blank" rel="noopener">Website</a>
        <a v-if="repo" class="btn btn-sm btn-outline-secondary" :href="repo" target="_blank" rel="noopener">Repositório</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ title: string; tech: string; website?: string; repo?: string }>()

type IconSpec = { folder: string; file: string }
const DEVICON = (folder: string, file: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${folder}/${file}`

const iconMap: Record<string, IconSpec> = {
  // frameworks/libs
  'next.js': { folder: 'nextjs', file: 'nextjs-original.svg' },
  'nextjs': { folder: 'nextjs', file: 'nextjs-original.svg' },
  'react': { folder: 'react', file: 'react-original.svg' },
  'vue': { folder: 'vuejs', file: 'vuejs-original.svg' },
  'vue.js': { folder: 'vuejs', file: 'vuejs-original.svg' },
  'nuxt': { folder: 'nuxtjs', file: 'nuxtjs-original.svg' },
  'nuxt.js': { folder: 'nuxtjs', file: 'nuxtjs-original.svg' },
  'prisma': { folder: 'prisma', file: 'prisma-original.svg' },
  'tailwind': { folder: 'tailwindcss', file: 'tailwindcss-original.svg' },

  // languages
  'typescript': { folder: 'typescript', file: 'typescript-original.svg' },
  'javascript': { folder: 'javascript', file: 'javascript-original.svg' },
  'java': { folder: 'java', file: 'java-original.svg' },
  'c#': { folder: 'csharp', file: 'csharp-original.svg' },
  'csharp': { folder: 'csharp', file: 'csharp-original.svg' },
  'html': { folder: 'html5', file: 'html5-original.svg' },
  'css': { folder: 'css3', file: 'css3-original.svg' },

  // databases
  'postgresql': { folder: 'postgresql', file: 'postgresql-original.svg' },
  'postgres': { folder: 'postgresql', file: 'postgresql-original.svg' },
  'mysql': { folder: 'mysql', file: 'mysql-original.svg' },
  'sqlite': { folder: 'sqlite', file: 'sqlite-original.svg' },
  'mongodb': { folder: 'mongodb', file: 'mongodb-original.svg' },
  'sql server': { folder: 'microsoftsqlserver', file: 'microsoftsqlserver-plain.svg' },
  'mssql': { folder: 'microsoftsqlserver', file: 'microsoftsqlserver-plain.svg' },

  // tools
  'gulp': { folder: 'gulp', file: 'gulp-plain.svg' }
}

const tokens = computed(() =>
  props.tech
    .split(',')
    .map(t => t.replace(/\(.*?\)/g, '').trim().toLowerCase())
    .filter(Boolean)
)

const iconList = computed(() => {
  const results: { src: string; alt: string }[] = []
  for (const token of tokens.value) {
    let key = Object.keys(iconMap).find(k => k === token)
    if (!key) key = Object.keys(iconMap).find(k => token.includes(k))
    if (key) {
      const spec = iconMap[key]
      results.push({ src: DEVICON(spec.folder, spec.file), alt: key })
    }
  }
  return results.filter((v, i, a) => a.findIndex(x => x.alt === v.alt) === i)
})
</script>

