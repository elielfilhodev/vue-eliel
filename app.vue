<template>
  <div class="tw-bg-slate-950 tw-text-slate-100 min-vh-100 d-flex flex-column">
    <NavBar />
    <NuxtPage />
    <SiteFooter />
  </div>
  
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { 'data-bs-theme': 'dark' } })
</script>
