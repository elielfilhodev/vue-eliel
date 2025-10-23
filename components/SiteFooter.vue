<template>
  <footer class="py-4 tw-bg-slate-900 tw-text-center mt-auto">
    <div class="container">
      <small class="tw-text-slate-400">&copy; {{ year }} Eliel Filho. Feito com Nuxt, Tailwind e Bootstrap.</small>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
